import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const userHandler = new Hono().get(
  '/user/:id',
  describeRoute({
    summary: 'User Information',
    description: 'Provides information about the user with the given ID.',
    tags: ['User'],
    operationId: 'getUser',
    responses: {
      '200': {
        description: 'User login information.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  avatar_url: Type.String({ description: "URL to the user's avatar on the VCS" }),
                  id: Type.String({ format: 'uuid', description: 'The unique ID of the user.' }),
                  login: Type.String({
                    description: 'The login information for the user on the VCS.',
                  }),
                  name: Type.String({ description: 'The name of the user.' }),
                }),
              ),
            ),
          },
        },
      },
      default: {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
            ),
          },
        },
        description: 'Error response.',
      },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
  (c) => { throw new Error('Not implemented') },
)
