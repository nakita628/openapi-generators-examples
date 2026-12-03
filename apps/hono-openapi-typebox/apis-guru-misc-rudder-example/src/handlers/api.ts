import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ChangeRequestSchema } from '../components'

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

export const apiHandler = new Hono().get(
  '/api/changeRequests',
  describeRoute({
    description: 'List all change requests',
    operationId: 'listChangeRequests',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  action: Type.Literal('listChangeRequests', {
                    description: 'The id of the action',
                  }),
                  data: Type.Object({ rules: Type.Array(ChangeRequestSchema) }),
                  result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                    description: 'Result of the request',
                  }),
                }),
              ),
            ),
          },
        },
        description: 'Change requests information',
      },
    },
    summary: 'List all change requests',
    tags: ['🧩 Change requests'],
  }),
  (c) => { throw new Error('Not implemented') },
)
