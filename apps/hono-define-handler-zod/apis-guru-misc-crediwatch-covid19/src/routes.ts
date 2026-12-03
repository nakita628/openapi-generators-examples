import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GetStatusSchema = z.object({
  answered_by: z.string().default('Not Available').exactOptional(),
  error: z.string().default('Call cant be placed').exactOptional(),
  option_selected: z.string().exactOptional(),
  phone_number: z.string().exactOptional(),
  previously_verified_at: z.string().exactOptional(),
  progress: z.string().default('Not Available').exactOptional(),
  token: z.string().default('Not Available').exactOptional(),
})

export type GetStatus = z.infer<typeof GetStatusSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.string()),
  msg: z.string(),
  type: z.string(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const PlaceCallSchema = z.object({
  answered_by: z.string().default('Not Available').exactOptional(),
  error: z.string().default('Call cant be placed').exactOptional(),
  option_selected: z.string().exactOptional(),
  phone_number: z.string().exactOptional(),
  previously_verified_at: z.string().exactOptional(),
  progress: z.string().default('Not Available').exactOptional(),
  token: z.string().default('Not Available').exactOptional(),
})

export type PlaceCall = z.infer<typeof PlaceCallSchema>

export const VerifyNameMetaSchema = z.object({
  job_id: z.string().default('111111111111111111111111').exactOptional(),
  job_time: z.int().default(24).exactOptional(),
  query: z.string(),
})

export type VerifyNameMeta = z.infer<typeof VerifyNameMetaSchema>

export const StatusCallSchema = z.object({ data: GetStatusSchema, meta: VerifyNameMetaSchema })

export type StatusCall = z.infer<typeof StatusCallSchema>

export const VerifyNameDataSchema = z.object({
  business_name: z.string().default('Not Available').exactOptional(),
  city: z.string().default('Not Available').exactOptional(),
  department_code_and_type: z.array(z.string()).default([]).exactOptional(),
  entity_type: z.string().default('Not Available').exactOptional(),
  is_gstn_verified: z.boolean().default(false).exactOptional(),
  nature_of_business: z.array(z.string()).default([]).exactOptional(),
  pincode: z.int().default(999999).exactOptional(),
  registration_date: z.string().default('Not Available').exactOptional(),
  registration_type: z.string().default('Not Available').exactOptional(),
  state: z.string().default('Not Available').exactOptional(),
})

export type VerifyNameData = z.infer<typeof VerifyNameDataSchema>

export const VerifyNameSchema = z.object({
  data: z.array(VerifyNameDataSchema),
  meta: VerifyNameMetaSchema,
})

export type VerifyName = z.infer<typeof VerifyNameSchema>

export const VerifyPhoneSchema = z.object({ data: PlaceCallSchema, meta: VerifyNameMetaSchema })

export type VerifyPhone = z.infer<typeof VerifyPhoneSchema>

export const getApiV1StatusCallHandler = defineHandler({
  query: z.object({ query: z.string() }),
  response: StatusCallSchema,
})

export const getApiV1StatusSkuHandler = defineHandler({
  query: z.object({ query: z.string() }),
  response: StatusCallSchema,
})

export const getApiV1VerifyNameHandler = defineHandler({
  query: z.object({
    query: z.string(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
  }),
  response: VerifyNameSchema,
})

export const getApiV1VerifyPhoneHandler = defineHandler({
  query: z.object({ query: z.string(), locking_period: z.any().default(24).exactOptional() }),
  response: VerifyPhoneSchema,
})

export const getApiV1VerifySkuHandler = defineHandler({
  query: z.object({ query: z.string(), locking_period: z.any().default(24).exactOptional() }),
  response: VerifyPhoneSchema,
})
