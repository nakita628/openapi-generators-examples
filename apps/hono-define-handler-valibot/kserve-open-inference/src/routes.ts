import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MetadataServerResponseSchema = v.pipe(
  v.object({ name: v.string(), version: v.string(), extensions: v.array(v.string()) }),
  v.description(''),
)

export type MetadataServerResponse = v.InferOutput<typeof MetadataServerResponseSchema>

export const MetadataServerErrorResponseSchema = v.object({ error: v.string() })

export type MetadataServerErrorResponse = v.InferOutput<typeof MetadataServerErrorResponseSchema>

export const MetadataTensorSchema = v.object({
  name: v.string(),
  datatype: v.string(),
  shape: v.array(v.pipe(v.number(), v.integer())),
})

export type MetadataTensor = v.InferOutput<typeof MetadataTensorSchema>

export const MetadataModelResponseSchema = v.object({
  name: v.string(),
  versions: v.optional(v.array(v.string())),
  platform: v.string(),
  inputs: v.optional(v.array(MetadataTensorSchema)),
  outputs: v.optional(v.array(MetadataTensorSchema)),
  properties: v.optional(v.record(v.string(), v.string())),
})

export type MetadataModelResponse = v.InferOutput<typeof MetadataModelResponseSchema>

export const MetadataModelErrorResponseSchema = v.object({ error: v.string() })

export type MetadataModelErrorResponse = v.InferOutput<typeof MetadataModelErrorResponseSchema>

export const ParametersSchema = v.object({})

export type Parameters = v.InferOutput<typeof ParametersSchema>

type TensorDataType = (TensorDataType | number | string | boolean)[]

export const TensorDataSchema: v.GenericSchema<TensorDataType> = v.array(
  v.union([v.lazy(() => TensorDataSchema), v.number(), v.string(), v.boolean()]),
)

export type TensorData = v.InferOutput<typeof TensorDataSchema>

export const RequestInputSchema = v.object({
  name: v.string(),
  shape: v.array(v.pipe(v.number(), v.integer())),
  datatype: v.string(),
  parameters: v.optional(ParametersSchema),
  data: TensorDataSchema,
})

export type RequestInput = v.InferOutput<typeof RequestInputSchema>

export const RequestOutputSchema = v.object({
  name: v.string(),
  parameters: v.optional(ParametersSchema),
})

export type RequestOutput = v.InferOutput<typeof RequestOutputSchema>

export const InferenceRequestSchema = v.object({
  id: v.optional(v.string()),
  parameters: v.optional(ParametersSchema),
  inputs: v.array(RequestInputSchema),
  outputs: v.optional(v.array(RequestOutputSchema)),
})

export type InferenceRequest = v.InferOutput<typeof InferenceRequestSchema>

export const ResponseOutputSchema = v.object({
  name: v.string(),
  shape: v.array(v.pipe(v.number(), v.integer())),
  datatype: v.string(),
  parameters: v.optional(ParametersSchema),
  data: TensorDataSchema,
})

export type ResponseOutput = v.InferOutput<typeof ResponseOutputSchema>

export const InferenceResponseSchema = v.object({
  model_name: v.string(),
  model_version: v.optional(v.string()),
  id: v.optional(v.string()),
  parameters: v.optional(ParametersSchema),
  outputs: v.array(ResponseOutputSchema),
})

export type InferenceResponse = v.InferOutput<typeof InferenceResponseSchema>

export const InferenceErrorResponseSchema = v.partial(v.object({ error: v.string() }))

export type InferenceErrorResponse = v.InferOutput<typeof InferenceErrorResponseSchema>

export const getV2HealthLiveHandler = defineHandler({})

export const getV2HealthReadyHandler = defineHandler({})

export const getV2ModelsMODELNAMEVersionsMODELVERSIONReadyHandler = defineHandler({
  param: v.object({ MODEL_NAME: v.string(), MODEL_VERSION: v.string() }),
})

export const getV2IndexHandler = defineHandler({ response: MetadataServerResponseSchema })

export const getV2ModelsMODELNAMEVersionsMODELVERSIONHandler = defineHandler({
  param: v.object({ MODEL_NAME: v.string(), MODEL_VERSION: v.string() }),
  response: MetadataModelResponseSchema,
})

export const postV2ModelsMODELNAMEVersionsMODELVERSIONInferHandler = defineHandler({
  param: v.object({ MODEL_NAME: v.string(), MODEL_VERSION: v.string() }),
  json: InferenceRequestSchema,
  response: InferenceResponseSchema,
})
