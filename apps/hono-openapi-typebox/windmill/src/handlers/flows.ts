import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OpenFlowSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const flowsHandler = new Hono()
  .get(
    '/flows/hub/list',
    describeRoute({
      summary: 'list all hub flows',
      operationId: 'listHubFlows',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'hub flows list',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    flows: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Number(),
                          flow_id: Type.Number(),
                          summary: Type.String(),
                          apps: Type.Array(Type.String()),
                          approved: Type.Boolean(),
                          votes: Type.Number(),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/hub/get/:id',
    describeRoute({
      summary: 'get hub flow by id',
      operationId: 'getHubFlowById',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'flow',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ flow: Type.Optional(OpenFlowSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
