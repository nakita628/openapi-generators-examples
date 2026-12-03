import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const XAuthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XUserIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            success: Schema.optionalKey(Schema.Boolean),
            error: Schema.optionalKey(Schema.String),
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
export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
      ),
      examples: { 'Success Example': { value: { success: true } } },
    },
  },
}
