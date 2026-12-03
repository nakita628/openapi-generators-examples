import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const GetStatusSchema = type({
  'answered_by?': 'string',
  'error?': 'string',
  'option_selected?': 'string',
  'phone_number?': 'string',
  'previously_verified_at?': 'string',
  'progress?': 'string',
  'token?': 'string',
}).configure({ ref: 'GetStatus' })

export type GetStatus = typeof GetStatusSchema.infer

export const ValidationErrorSchema = type({
  loc: 'string[]',
  msg: 'string',
  type: 'string',
}).configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({
  'detail?': type(ValidationErrorSchema).array(),
}).configure({ ref: 'HTTPValidationError' })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const PlaceCallSchema = type({
  'answered_by?': 'string',
  'error?': 'string',
  'option_selected?': 'string',
  'phone_number?': 'string',
  'previously_verified_at?': 'string',
  'progress?': 'string',
  'token?': 'string',
}).configure({ ref: 'PlaceCall' })

export type PlaceCall = typeof PlaceCallSchema.infer

export const VerifyNameMetaSchema = type({
  'job_id?': 'string',
  'job_time?': 'number.integer',
  query: 'string',
}).configure({ ref: 'VerifyNameMeta' })

export type VerifyNameMeta = typeof VerifyNameMetaSchema.infer

export const StatusCallSchema = type({
  data: GetStatusSchema,
  meta: VerifyNameMetaSchema,
}).configure({ ref: 'StatusCall' })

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
}).configure({ ref: 'VerifyNameData' })

export type VerifyNameData = typeof VerifyNameDataSchema.infer

export const VerifyNameSchema = type({
  data: type(VerifyNameDataSchema).array(),
  meta: VerifyNameMetaSchema,
}).configure({ ref: 'VerifyName' })

export type VerifyName = typeof VerifyNameSchema.infer

export const VerifyPhoneSchema = type({
  data: PlaceCallSchema,
  meta: VerifyNameMetaSchema,
}).configure({ ref: 'VerifyPhone' })

export type VerifyPhone = typeof VerifyPhoneSchema.infer
