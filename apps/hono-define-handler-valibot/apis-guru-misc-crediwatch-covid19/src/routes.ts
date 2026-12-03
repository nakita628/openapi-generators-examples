import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GetStatusSchema = v.object({
  answered_by: v.optional(v.string(), 'Not Available'),
  error: v.optional(v.string(), 'Call cant be placed'),
  option_selected: v.optional(v.string()),
  phone_number: v.optional(v.string()),
  previously_verified_at: v.optional(v.string()),
  progress: v.optional(v.string(), 'Not Available'),
  token: v.optional(v.string(), 'Not Available'),
})

export type GetStatus = v.InferOutput<typeof GetStatusSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.string()),
  msg: v.string(),
  type: v.string(),
})

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const PlaceCallSchema = v.object({
  answered_by: v.optional(v.string(), 'Not Available'),
  error: v.optional(v.string(), 'Call cant be placed'),
  option_selected: v.optional(v.string()),
  phone_number: v.optional(v.string()),
  previously_verified_at: v.optional(v.string()),
  progress: v.optional(v.string(), 'Not Available'),
  token: v.optional(v.string(), 'Not Available'),
})

export type PlaceCall = v.InferOutput<typeof PlaceCallSchema>

export const VerifyNameMetaSchema = v.object({
  job_id: v.optional(v.string(), '111111111111111111111111'),
  job_time: v.optional(v.pipe(v.number(), v.integer()), 24),
  query: v.string(),
})

export type VerifyNameMeta = v.InferOutput<typeof VerifyNameMetaSchema>

export const StatusCallSchema = v.object({ data: GetStatusSchema, meta: VerifyNameMetaSchema })

export type StatusCall = v.InferOutput<typeof StatusCallSchema>

export const VerifyNameDataSchema = v.object({
  business_name: v.optional(v.string(), 'Not Available'),
  city: v.optional(v.string(), 'Not Available'),
  department_code_and_type: v.optional(v.array(v.string()), []),
  entity_type: v.optional(v.string(), 'Not Available'),
  is_gstn_verified: v.optional(v.boolean(), false),
  nature_of_business: v.optional(v.array(v.string()), []),
  pincode: v.optional(v.pipe(v.number(), v.integer()), 999999),
  registration_date: v.optional(v.string(), 'Not Available'),
  registration_type: v.optional(v.string(), 'Not Available'),
  state: v.optional(v.string(), 'Not Available'),
})

export type VerifyNameData = v.InferOutput<typeof VerifyNameDataSchema>

export const VerifyNameSchema = v.object({
  data: v.array(VerifyNameDataSchema),
  meta: VerifyNameMetaSchema,
})

export type VerifyName = v.InferOutput<typeof VerifyNameSchema>

export const VerifyPhoneSchema = v.object({ data: PlaceCallSchema, meta: VerifyNameMetaSchema })

export type VerifyPhone = v.InferOutput<typeof VerifyPhoneSchema>

export const getApiV1StatusCallHandler = defineHandler({
  query: v.object({ query: v.string() }),
  response: StatusCallSchema,
})

export const getApiV1StatusSkuHandler = defineHandler({
  query: v.object({ query: v.string() }),
  response: StatusCallSchema,
})

export const getApiV1VerifyNameHandler = defineHandler({
  query: v.object({
    query: v.string(),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
  }),
  response: VerifyNameSchema,
})

export const getApiV1VerifyPhoneHandler = defineHandler({
  query: v.object({
    query: v.string(),
    locking_period: v.pipe(v.optional(v.any(), '24'), v.metadata({ default: 24 })),
  }),
  response: VerifyPhoneSchema,
})

export const getApiV1VerifySkuHandler = defineHandler({
  query: v.object({
    query: v.string(),
    locking_period: v.pipe(v.optional(v.any(), '24'), v.metadata({ default: 24 })),
  }),
  response: VerifyPhoneSchema,
})
