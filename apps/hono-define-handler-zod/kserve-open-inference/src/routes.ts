import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MetadataServerResponseSchema = z
  .object({ name: z.string(), version: z.string(), extensions: z.array(z.string()) })
  .meta({ description: '' })

export type MetadataServerResponse = z.infer<typeof MetadataServerResponseSchema>

export const MetadataServerErrorResponseSchema = z.object({ error: z.string() })

export type MetadataServerErrorResponse = z.infer<typeof MetadataServerErrorResponseSchema>

export const MetadataTensorSchema = z.object({
  name: z.string(),
  datatype: z.string(),
  shape: z.array(z.int()),
})

export type MetadataTensor = z.infer<typeof MetadataTensorSchema>

export const MetadataModelResponseSchema = z.object({
  name: z.string(),
  versions: z.array(z.string()).exactOptional(),
  platform: z.string(),
  inputs: z.array(MetadataTensorSchema).exactOptional(),
  outputs: z.array(MetadataTensorSchema).exactOptional(),
  properties: z.record(z.string(), z.string()).exactOptional(),
})

export type MetadataModelResponse = z.infer<typeof MetadataModelResponseSchema>

export const MetadataModelErrorResponseSchema = z.object({ error: z.string() })

export type MetadataModelErrorResponse = z.infer<typeof MetadataModelErrorResponseSchema>

export const ParametersSchema = z.object({})

export type Parameters = z.infer<typeof ParametersSchema>

type TensorDataType = (TensorDataType | number | string | boolean)[]

export const TensorDataSchema: z.ZodType<TensorDataType> = z.array(
  z.union([z.lazy(() => TensorDataSchema), z.number(), z.string(), z.boolean()]),
)

export type TensorData = z.infer<typeof TensorDataSchema>

export const RequestInputSchema = z.object({
  name: z.string(),
  shape: z.array(z.int()),
  datatype: z.string(),
  parameters: ParametersSchema.exactOptional(),
  data: TensorDataSchema,
})

export type RequestInput = z.infer<typeof RequestInputSchema>

export const RequestOutputSchema = z.object({
  name: z.string(),
  parameters: ParametersSchema.exactOptional(),
})

export type RequestOutput = z.infer<typeof RequestOutputSchema>

export const InferenceRequestSchema = z.object({
  id: z.string().exactOptional(),
  parameters: ParametersSchema.exactOptional(),
  inputs: z.array(RequestInputSchema),
  outputs: z.array(RequestOutputSchema).exactOptional(),
})

export type InferenceRequest = z.infer<typeof InferenceRequestSchema>

export const ResponseOutputSchema = z.object({
  name: z.string(),
  shape: z.array(z.int()),
  datatype: z.string(),
  parameters: ParametersSchema.exactOptional(),
  data: TensorDataSchema,
})

export type ResponseOutput = z.infer<typeof ResponseOutputSchema>

export const InferenceResponseSchema = z.object({
  model_name: z.string(),
  model_version: z.string().exactOptional(),
  id: z.string().exactOptional(),
  parameters: ParametersSchema.exactOptional(),
  outputs: z.array(ResponseOutputSchema),
})

export type InferenceResponse = z.infer<typeof InferenceResponseSchema>

export const InferenceErrorResponseSchema = z.object({ error: z.string().exactOptional() })

export type InferenceErrorResponse = z.infer<typeof InferenceErrorResponseSchema>

export const getV2HealthLiveHandler = defineHandler({})

export const getV2HealthReadyHandler = defineHandler({})

export const getV2ModelsMODELNAMEVersionsMODELVERSIONReadyHandler = defineHandler({
  param: z.object({ MODEL_NAME: z.string(), MODEL_VERSION: z.string() }),
})

export const getV2IndexHandler = defineHandler({ response: MetadataServerResponseSchema })

export const getV2ModelsMODELNAMEVersionsMODELVERSIONHandler = defineHandler({
  param: z.object({ MODEL_NAME: z.string(), MODEL_VERSION: z.string() }),
  response: MetadataModelResponseSchema,
})

export const postV2ModelsMODELNAMEVersionsMODELVERSIONInferHandler = defineHandler({
  param: z.object({ MODEL_NAME: z.string(), MODEL_VERSION: z.string() }),
  json: InferenceRequestSchema,
  response: InferenceResponseSchema,
})
