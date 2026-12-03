import * as z from 'zod'

export const MetadataServerResponseSchema = z
  .object({ name: z.string(), version: z.string(), extensions: z.array(z.string()) })
  .meta({ description: '' })
  .meta({ ref: 'metadata_server_response' })

export type MetadataServerResponse = z.infer<typeof MetadataServerResponseSchema>

export const MetadataServerErrorResponseSchema = z
  .object({ error: z.string() })
  .meta({ ref: 'metadata_server_error_response' })

export type MetadataServerErrorResponse = z.infer<typeof MetadataServerErrorResponseSchema>

export const MetadataTensorSchema = z
  .object({ name: z.string(), datatype: z.string(), shape: z.array(z.int()) })
  .meta({ ref: 'metadata_tensor' })

export type MetadataTensor = z.infer<typeof MetadataTensorSchema>

export const MetadataModelResponseSchema = z
  .object({
    name: z.string(),
    versions: z.array(z.string()).exactOptional(),
    platform: z.string(),
    inputs: z.array(MetadataTensorSchema).exactOptional(),
    outputs: z.array(MetadataTensorSchema).exactOptional(),
    properties: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'metadata_model_response' })

export type MetadataModelResponse = z.infer<typeof MetadataModelResponseSchema>

export const MetadataModelErrorResponseSchema = z
  .object({ error: z.string() })
  .meta({ ref: 'metadata_model_error_response' })

export type MetadataModelErrorResponse = z.infer<typeof MetadataModelErrorResponseSchema>

export const ParametersSchema = z.object({}).meta({ ref: 'parameters' })

export type Parameters = z.infer<typeof ParametersSchema>

type TensorDataType = (TensorDataType | number | string | boolean)[]

export const TensorDataSchema: z.ZodType<TensorDataType> = z
  .array(z.union([z.lazy(() => TensorDataSchema), z.number(), z.string(), z.boolean()]))
  .meta({ ref: 'tensor_data' })

export type TensorData = z.infer<typeof TensorDataSchema>

export const RequestInputSchema = z
  .object({
    name: z.string(),
    shape: z.array(z.int()),
    datatype: z.string(),
    parameters: ParametersSchema.exactOptional(),
    data: TensorDataSchema,
  })
  .meta({ ref: 'request_input' })

export type RequestInput = z.infer<typeof RequestInputSchema>

export const RequestOutputSchema = z
  .object({ name: z.string(), parameters: ParametersSchema.exactOptional() })
  .meta({ ref: 'request_output' })

export type RequestOutput = z.infer<typeof RequestOutputSchema>

export const InferenceRequestSchema = z
  .object({
    id: z.string().exactOptional(),
    parameters: ParametersSchema.exactOptional(),
    inputs: z.array(RequestInputSchema),
    outputs: z.array(RequestOutputSchema).exactOptional(),
  })
  .meta({ ref: 'inference_request' })

export type InferenceRequest = z.infer<typeof InferenceRequestSchema>

export const ResponseOutputSchema = z
  .object({
    name: z.string(),
    shape: z.array(z.int()),
    datatype: z.string(),
    parameters: ParametersSchema.exactOptional(),
    data: TensorDataSchema,
  })
  .meta({ ref: 'response_output' })

export type ResponseOutput = z.infer<typeof ResponseOutputSchema>

export const InferenceResponseSchema = z
  .object({
    model_name: z.string(),
    model_version: z.string().exactOptional(),
    id: z.string().exactOptional(),
    parameters: ParametersSchema.exactOptional(),
    outputs: z.array(ResponseOutputSchema),
  })
  .meta({ ref: 'inference_response' })

export type InferenceResponse = z.infer<typeof InferenceResponseSchema>

export const InferenceErrorResponseSchema = z
  .object({ error: z.string().exactOptional() })
  .meta({ ref: 'inference_error_response' })

export type InferenceErrorResponse = z.infer<typeof InferenceErrorResponseSchema>
