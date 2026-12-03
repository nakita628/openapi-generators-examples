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

export type GetStatusSchema = typeof GetStatusSchema.infer

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationErrorSchema = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationErrorSchema = typeof HTTPValidationErrorSchema.infer

export const PlaceCallSchema = type({
  'answered_by?': 'string',
  'error?': 'string',
  'option_selected?': 'string',
  'phone_number?': 'string',
  'previously_verified_at?': 'string',
  'progress?': 'string',
  'token?': 'string',
})

export type PlaceCallSchema = typeof PlaceCallSchema.infer

export const VerifyNameMetaSchema = type({
  'job_id?': 'string',
  'job_time?': 'number.integer',
  query: 'string',
})

export type VerifyNameMetaSchema = typeof VerifyNameMetaSchema.infer

export const StatusCallSchema = type({ data: GetStatusSchema, meta: VerifyNameMetaSchema })

export type StatusCallSchema = typeof StatusCallSchema.infer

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

export type VerifyNameDataSchema = typeof VerifyNameDataSchema.infer

export const VerifyNameSchema = type({
  data: type(VerifyNameDataSchema).array(),
  meta: VerifyNameMetaSchema,
})

export type VerifyNameSchema = typeof VerifyNameSchema.infer

export const VerifyPhoneSchema = type({ data: PlaceCallSchema, meta: VerifyNameMetaSchema })

export type VerifyPhoneSchema = typeof VerifyPhoneSchema.infer
