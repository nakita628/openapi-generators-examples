import { resolver, validator } from 'hono-openapi'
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

export const AuthTokenParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] })),
)
export const AuthTokenNotRequiredParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] })),
)
export const UserIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] })),
)
export const UserIdNotRequiredParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] })),
)

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) }))),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            success: Type.Optional(Type.Boolean()),
            error: Type.Optional(Type.String()),
          }),
        ),
      ),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
