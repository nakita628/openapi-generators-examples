import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GetStatusSchema = type({
  'answered_by?': 'string',
  'error?': 'string',
  'option_selected?': 'string',
  'phone_number?': 'string',
  'previously_verified_at?': 'string',
  'progress?': 'string',
  'token?': 'string',
})

export type GetStatus = typeof GetStatusSchema.infer

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const PlaceCallSchema = type({
  'answered_by?': 'string',
  'error?': 'string',
  'option_selected?': 'string',
  'phone_number?': 'string',
  'previously_verified_at?': 'string',
  'progress?': 'string',
  'token?': 'string',
})

export type PlaceCall = typeof PlaceCallSchema.infer

export const VerifyNameMetaSchema = type({
  'job_id?': 'string',
  'job_time?': 'number.integer',
  query: 'string',
})

export type VerifyNameMeta = typeof VerifyNameMetaSchema.infer

export const StatusCallSchema = type({ data: GetStatusSchema, meta: VerifyNameMetaSchema })

export type StatusCall = typeof StatusCallSchema.infer

export const VerifyNameDataSchema = type({
  'business_name?': 'string',
  'city?': 'string',
  'department_code_and_type?': 'string[]',
  'entity_type?': 'string',
  'is_gstn_verified?': 'boolean',
  'nature_of_business?': 'string[]',
  'pincode?': 'number.integer',
  'registration_date?': 'string',
  'registration_type?': 'string',
  'state?': 'string',
})

export type VerifyNameData = typeof VerifyNameDataSchema.infer

export const VerifyNameSchema = type({
  data: type(VerifyNameDataSchema).array(),
  meta: VerifyNameMetaSchema,
})

export type VerifyName = typeof VerifyNameSchema.infer

export const VerifyPhoneSchema = type({ data: PlaceCallSchema, meta: VerifyNameMetaSchema })

export type VerifyPhone = typeof VerifyPhoneSchema.infer

export const getApiV1StatusCallHandler = defineHandler({
  query: { '~standard': type({ query: 'string' })['~standard'] },
  response: { '~standard': StatusCallSchema['~standard'] },
})

export const getApiV1StatusSkuHandler = defineHandler({
  query: { '~standard': type({ query: 'string' })['~standard'] },
  response: { '~standard': StatusCallSchema['~standard'] },
})

export const getApiV1VerifyNameHandler = defineHandler({
  query: {
    '~standard': type({ query: 'string', 'state?': 'string', 'city?': 'string' })['~standard'],
  },
  response: { '~standard': VerifyNameSchema['~standard'] },
})

export const getApiV1VerifyPhoneHandler = defineHandler({
  query: { '~standard': type({ query: 'string', 'locking_period?': 'unknown' })['~standard'] },
  response: { '~standard': VerifyPhoneSchema['~standard'] },
})

export const getApiV1VerifySkuHandler = defineHandler({
  query: { '~standard': type({ query: 'string', 'locking_period?': 'unknown' })['~standard'] },
  response: { '~standard': VerifyPhoneSchema['~standard'] },
})
