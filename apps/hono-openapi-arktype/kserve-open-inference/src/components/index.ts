import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const MetadataServerResponseSchema = type({
  name: 'string',
  version: 'string',
  extensions: 'string[]',
})
  .describe('')
  .configure({ ref: 'metadata_server_response' })

export type MetadataServerResponse = typeof MetadataServerResponseSchema.infer

export const MetadataServerErrorResponseSchema = type({ error: 'string' }).configure({
  ref: 'metadata_server_error_response',
})

export type MetadataServerErrorResponse = typeof MetadataServerErrorResponseSchema.infer

export const MetadataTensorSchema = type({
  name: 'string',
  datatype: 'string',
  shape: 'number.integer[]',
}).configure({ ref: 'metadata_tensor' })

export type MetadataTensor = typeof MetadataTensorSchema.infer

export const MetadataModelResponseSchema = type({
  name: 'string',
  'versions?': 'string[]',
  platform: 'string',
  'inputs?': type(MetadataTensorSchema).array(),
  'outputs?': type(MetadataTensorSchema).array(),
  'properties?': type({ '[string]': 'string' }),
}).configure({ ref: 'metadata_model_response' })

export type MetadataModelResponse = typeof MetadataModelResponseSchema.infer

export const MetadataModelErrorResponseSchema = type({ error: 'string' }).configure({
  ref: 'metadata_model_error_response',
})

export type MetadataModelErrorResponse = typeof MetadataModelErrorResponseSchema.infer

export const ParametersSchema = type({}).configure({ ref: 'parameters' })

export type Parameters = typeof ParametersSchema.infer

export const TensorDataSchema = scope({
  TensorDataSchema: ['TensorDataSchema | number | string | boolean', '[]'],
})
  .export()
  .TensorDataSchema.configure({ ref: 'tensor_data' })

export type TensorData = typeof TensorDataSchema.infer

export const RequestInputSchema = type({
  name: 'string',
  shape: 'number.integer[]',
  datatype: 'string',
  'parameters?': ParametersSchema,
  data: TensorDataSchema,
}).configure({ ref: 'request_input' })

export type RequestInput = typeof RequestInputSchema.infer

export const RequestOutputSchema = type({
  name: 'string',
  'parameters?': ParametersSchema,
}).configure({ ref: 'request_output' })

export type RequestOutput = typeof RequestOutputSchema.infer

export const InferenceRequestSchema = type({
  'id?': 'string',
  'parameters?': ParametersSchema,
  inputs: type(RequestInputSchema).array(),
  'outputs?': type(RequestOutputSchema).array(),
}).configure({ ref: 'inference_request' })

export type InferenceRequest = typeof InferenceRequestSchema.infer

export const ResponseOutputSchema = type({
  name: 'string',
  shape: 'number.integer[]',
  datatype: 'string',
  'parameters?': ParametersSchema,
  data: TensorDataSchema,
}).configure({ ref: 'response_output' })

export type ResponseOutput = typeof ResponseOutputSchema.infer

export const InferenceResponseSchema = type({
  model_name: 'string',
  'model_version?': 'string',
  'id?': 'string',
  'parameters?': ParametersSchema,
  outputs: type(ResponseOutputSchema).array(),
}).configure({ ref: 'inference_response' })

export type InferenceResponse = typeof InferenceResponseSchema.infer

export const InferenceErrorResponseSchema = type({ 'error?': 'string' }).configure({
  ref: 'inference_error_response',
})

export type InferenceErrorResponse = typeof InferenceErrorResponseSchema.infer
