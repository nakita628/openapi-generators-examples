import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefaultErrorResponseEntitySchema, GrantAccountSchema } from '../components'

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

export const grantAccountsHandler = new Hono().get(
  '/grantAccounts/:id',
  describeRoute({
    tags: ['Grant accounts'],
    summary: 'Get the information of your grant account',
    description:
      'Returns the details of the specified grant account. This account tracks existing grants in your marketplace or platform.',
    operationId: 'get-grantAccounts-id',
    responses: {
      '200': {
        description: 'OK - The request has succeeded.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GrantAccountSchema)) },
        },
      },
      '404': {
        description: 'Not Found - The entity was not found.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
          },
        },
      },
      '422': {
        description: 'Unprocessable Entity - A request validation error.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
          },
        },
      },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
