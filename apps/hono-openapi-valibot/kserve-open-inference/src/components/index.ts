import * as v from 'valibot'

export const MetadataServerResponseSchema = v.pipe(
  v.pipe(
    v.object({ name: v.string(), version: v.string(), extensions: v.array(v.string()) }),
    v.description(''),
  ),
  v.metadata({ ref: 'metadata_server_response' }),
)

export type MetadataServerResponse = v.InferOutput<typeof MetadataServerResponseSchema>

export const MetadataServerErrorResponseSchema = v.pipe(
  v.object({ error: v.string() }),
  v.metadata({ ref: 'metadata_server_error_response' }),
)

export type MetadataServerErrorResponse = v.InferOutput<typeof MetadataServerErrorResponseSchema>

export const MetadataTensorSchema = v.pipe(
  v.object({
    name: v.string(),
    datatype: v.string(),
    shape: v.array(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'metadata_tensor' }),
)

export type MetadataTensor = v.InferOutput<typeof MetadataTensorSchema>

export const MetadataModelResponseSchema = v.pipe(
  v.object({
    name: v.string(),
    versions: v.optional(v.array(v.string())),
    platform: v.string(),
    inputs: v.optional(v.array(MetadataTensorSchema)),
    outputs: v.optional(v.array(MetadataTensorSchema)),
    properties: v.optional(v.record(v.string(), v.string())),
  }),
  v.metadata({ ref: 'metadata_model_response' }),
)

export type MetadataModelResponse = v.InferOutput<typeof MetadataModelResponseSchema>

export const MetadataModelErrorResponseSchema = v.pipe(
  v.object({ error: v.string() }),
  v.metadata({ ref: 'metadata_model_error_response' }),
)

export type MetadataModelErrorResponse = v.InferOutput<typeof MetadataModelErrorResponseSchema>

export const ParametersSchema = v.pipe(v.object({}), v.metadata({ ref: 'parameters' }))

export type Parameters = v.InferOutput<typeof ParametersSchema>

type TensorDataType = (TensorDataType | number | string | boolean)[]

export const TensorDataSchema: v.GenericSchema<TensorDataType> = v.pipe(
  v.array(v.union([v.lazy(() => TensorDataSchema), v.number(), v.string(), v.boolean()])),
  v.metadata({ ref: 'tensor_data' }),
)

export type TensorData = v.InferOutput<typeof TensorDataSchema>

export const RequestInputSchema = v.pipe(
  v.object({
    name: v.string(),
    shape: v.array(v.pipe(v.number(), v.integer())),
    datatype: v.string(),
    parameters: v.optional(ParametersSchema),
    data: TensorDataSchema,
  }),
  v.metadata({ ref: 'request_input' }),
)

export type RequestInput = v.InferOutput<typeof RequestInputSchema>

export const RequestOutputSchema = v.pipe(
  v.object({ name: v.string(), parameters: v.optional(ParametersSchema) }),
  v.metadata({ ref: 'request_output' }),
)

export type RequestOutput = v.InferOutput<typeof RequestOutputSchema>

export const InferenceRequestSchema = v.pipe(
  v.object({
    id: v.optional(v.string()),
    parameters: v.optional(ParametersSchema),
    inputs: v.array(RequestInputSchema),
    outputs: v.optional(v.array(RequestOutputSchema)),
  }),
  v.metadata({ ref: 'inference_request' }),
)

export type InferenceRequest = v.InferOutput<typeof InferenceRequestSchema>

export const ResponseOutputSchema = v.pipe(
  v.object({
    name: v.string(),
    shape: v.array(v.pipe(v.number(), v.integer())),
    datatype: v.string(),
    parameters: v.optional(ParametersSchema),
    data: TensorDataSchema,
  }),
  v.metadata({ ref: 'response_output' }),
)

export type ResponseOutput = v.InferOutput<typeof ResponseOutputSchema>

export const InferenceResponseSchema = v.pipe(
  v.object({
    model_name: v.string(),
    model_version: v.optional(v.string()),
    id: v.optional(v.string()),
    parameters: v.optional(ParametersSchema),
    outputs: v.array(ResponseOutputSchema),
  }),
  v.metadata({ ref: 'inference_response' }),
)

export type InferenceResponse = v.InferOutput<typeof InferenceResponseSchema>

export const InferenceErrorResponseSchema = v.pipe(
  v.partial(v.object({ error: v.string() })),
  v.metadata({ ref: 'inference_error_response' }),
)

export type InferenceErrorResponse = v.InferOutput<typeof InferenceErrorResponseSchema>
