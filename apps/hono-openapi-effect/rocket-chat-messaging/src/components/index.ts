import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const OptionalRoomIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OptionalRoomNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RoomIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OptionalUsernameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AuthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const CountParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const SortParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Unknown))
export const FilterNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterTypeGroupParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
      ),
      examples: { Success: { value: { success: true } } },
    },
  },
}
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
