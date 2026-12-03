import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const appsHandler = new Hono()
  .get(
    '/apps/hub/list',
    describeRoute({
      summary: 'list all hub apps',
      operationId: 'listHubApps',
      tags: ['app'],
      responses: {
        '200': {
          description: 'hub apps list',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    apps: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Number(),
                          app_id: Type.Number(),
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
    '/apps/hub/get/:id',
    describeRoute({
      summary: 'get hub app by id',
      operationId: 'getHubAppById',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ app: Type.Object({ summary: Type.String(), value: Type.Any() }) }),
                ),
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
  .get(
    '/apps/hub/get_raw/:id',
    describeRoute({
      summary: 'get hub raw app by id',
      operationId: 'getHubRawAppById',
      tags: ['app'],
      responses: {
        '200': {
          description: 'raw app',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ app: Type.Object({ summary: Type.String(), value: Type.Any() }) }),
                ),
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
