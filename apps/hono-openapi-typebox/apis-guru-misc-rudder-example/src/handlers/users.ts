import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ValidatedUserSchema } from '../components'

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

export const usersHandler = new Hono().get(
  '/users',
  describeRoute({
    description: 'List all validated and unvalidated users',
    operationId: 'listUsers',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  action: Type.Literal('listUsers', { description: 'The id of the action' }),
                  data: Type.Array(ValidatedUserSchema),
                  result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                    description: 'Result of the request',
                  }),
                }),
              ),
            ),
          },
        },
        description: 'List users',
      },
    },
    summary: 'List user',
    tags: ['🧩 Change requests'],
  }),
  (c) => { throw new Error('Not implemented') },
)
