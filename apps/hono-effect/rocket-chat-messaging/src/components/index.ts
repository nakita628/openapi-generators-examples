import { Schema, SchemaTransformation } from 'effect'

export const OptionalRoomIdParamsSchema = Schema.String
export const OptionalRoomNameParamsSchema = Schema.String
export const RoomIdParamsSchema = Schema.String
export const OptionalUsernameParamsSchema = Schema.String
export const AuthTokenParamsSchema = Schema.String
export const UserIdParamsSchema = Schema.String
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const CountParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const SortParamsSchema = Schema.Unknown
export const FilterNameParamsSchema = Schema.String
export const FilterTypeGroupParamsSchema = Schema.String

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
      }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
