import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const GetStatusSchema = Schema.Struct({
  answered_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
  error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Call cant be placed'))),
  option_selected: Schema.optionalKey(Schema.String),
  phone_number: Schema.optionalKey(Schema.String),
  previously_verified_at: Schema.optionalKey(Schema.String),
  progress: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
  token: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
})

export type GetStatus = Schema.Schema.Type<typeof GetStatusSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const PlaceCallSchema = Schema.Struct({
  answered_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
  error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Call cant be placed'))),
  option_selected: Schema.optionalKey(Schema.String),
  phone_number: Schema.optionalKey(Schema.String),
  previously_verified_at: Schema.optionalKey(Schema.String),
  progress: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
  token: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
})

export type PlaceCall = Schema.Schema.Type<typeof PlaceCallSchema>

export const VerifyNameMetaSchema = Schema.Struct({
  job_id: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('111111111111111111111111')),
  ),
  job_time: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(24)),
  ),
  query: Schema.String,
})

export type VerifyNameMeta = Schema.Schema.Type<typeof VerifyNameMetaSchema>

export const StatusCallSchema = Schema.Struct({ data: GetStatusSchema, meta: VerifyNameMetaSchema })

export type StatusCall = Schema.Schema.Type<typeof StatusCallSchema>

export const VerifyNameDataSchema = Schema.Struct({
  business_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
  city: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
  department_code_and_type: Schema.Array(Schema.String).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  entity_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
  is_gstn_verified: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  nature_of_business: Schema.Array(Schema.String).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  pincode: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(999999)),
  ),
  registration_date: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Not Available')),
  ),
  registration_type: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Not Available')),
  ),
  state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
})

export type VerifyNameData = Schema.Schema.Type<typeof VerifyNameDataSchema>

export const VerifyNameSchema = Schema.Struct({
  data: Schema.Array(VerifyNameDataSchema),
  meta: VerifyNameMetaSchema,
})

export type VerifyName = Schema.Schema.Type<typeof VerifyNameSchema>

export const VerifyPhoneSchema = Schema.Struct({
  data: PlaceCallSchema,
  meta: VerifyNameMetaSchema,
})

export type VerifyPhone = Schema.Schema.Type<typeof VerifyPhoneSchema>

export const getApiV1StatusCallHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  response: Schema.toStandardSchemaV1(StatusCallSchema),
})

export const getApiV1StatusSkuHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  response: Schema.toStandardSchemaV1(StatusCallSchema),
})

export const getApiV1VerifyNameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      state: Schema.optionalKey(Schema.String),
      city: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VerifyNameSchema),
})

export const getApiV1VerifyPhoneHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      locking_period: Schema.Unknown.pipe(Schema.withDecodingDefaultType(Effect.succeed(24))),
    }),
  ),
  response: Schema.toStandardSchemaV1(VerifyPhoneSchema),
})

export const getApiV1VerifySkuHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      locking_period: Schema.Unknown.pipe(Schema.withDecodingDefaultType(Effect.succeed(24))),
    }),
  ),
  response: Schema.toStandardSchemaV1(VerifyPhoneSchema),
})
