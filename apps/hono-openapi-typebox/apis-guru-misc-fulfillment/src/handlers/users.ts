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

export const usersHandler = new Hono().get(
  '/users/me',
  describeRoute({
    description:
      "Returns the user profile of the access token's owner. This could be useful if managing multiple accounts or confirming validity of a token.",
    operationId: 'get-users-me',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    apiKey: Type.Optional(
                      Type.String({ description: 'Depricated', deprecated: true }),
                    ),
                    contactInfo: Type.Optional(
                      Type.Object(
                        {
                          apiKey: Type.Optional(
                            Type.String({ description: 'Depricated', deprecated: true }),
                          ),
                          contactInfo: Type.Optional(
                            Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
                          ),
                          createDate: Type.Optional(Type.String({ format: 'date-time' })),
                          deptLeader: Type.Optional(Type.Boolean({ deprecated: true })),
                          id: Type.Integer(),
                          merchant: Type.Optional(
                            Type.Object({ id: Type.Optional(Type.Integer()) }),
                          ),
                          name: Type.Optional(Type.String()),
                          status: Type.Optional(Type.Boolean()),
                          updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
                          updatedBy: Type.Optional(Type.String({ format: 'date-time' })),
                          username: Type.Optional(Type.String()),
                        },
                        { description: '' },
                      ),
                    ),
                    createDate: Type.Optional(Type.String({ format: 'date-time' })),
                    deptLeader: Type.Optional(Type.Boolean({ deprecated: true })),
                    id: Type.Integer(),
                    merchant: Type.Optional(Type.Object({ id: Type.Optional(Type.Integer()) })),
                    name: Type.Optional(Type.String()),
                    status: Type.Optional(Type.Boolean()),
                    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
                    updatedBy: Type.Optional(Type.String({ format: 'date-time' })),
                    username: Type.Optional(Type.String()),
                  },
                  { description: '' },
                ),
              ),
            ),
          },
        },
        description: 'User',
      },
    },
    security: [{ fdcAuth: ['oms'] }],
    summary: 'About Me',
    tags: ['Users'],
  }),
  (c) => { throw new Error('Not implemented') },
)
