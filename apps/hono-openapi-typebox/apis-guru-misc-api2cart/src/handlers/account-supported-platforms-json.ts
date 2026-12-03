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

export const accountSupportedPlatformsJsonHandler = new Hono().get(
  '/account.supported_platforms.json',
  describeRoute({
    description: 'Get list of supported platforms',
    operationId: 'AccountSupportedPlatforms',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  result: Type.Optional(
                    Type.Object({
                      supported_platforms: Type.Optional(
                        Type.Array(
                          Type.Object({
                            cart_id: Type.Optional(Type.String()),
                            cart_method: Type.Optional(Type.String()),
                            cart_name: Type.Optional(Type.String()),
                            cart_versions: Type.Optional(Type.String()),
                            params: Type.Optional(
                              Type.Object({
                                additional: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      description: Type.Optional(Type.String()),
                                      name: Type.Optional(Type.String()),
                                    }),
                                  ),
                                ),
                                required: Type.Optional(
                                  Type.Array(
                                    Type.Array(
                                      Type.Object({
                                        description: Type.Optional(Type.String()),
                                        name: Type.Optional(Type.String()),
                                      }),
                                    ),
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  return_code: Type.Optional(Type.Integer()),
                  return_message: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [] }],
    tags: ['account'],
  }),
  (c) => { throw new Error('Not implemented') },
)
