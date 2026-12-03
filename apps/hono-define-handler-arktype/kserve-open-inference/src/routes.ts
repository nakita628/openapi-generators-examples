import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const MetadataServerResponseSchema = type({
  name: 'string',
  version: 'string',
  extensions: 'string[]',
}).describe('')

export type MetadataServerResponse = typeof MetadataServerResponseSchema.infer

export const MetadataServerErrorResponseSchema = type({ error: 'string' })

export type MetadataServerErrorResponse = typeof MetadataServerErrorResponseSchema.infer

export const MetadataTensorSchema = type({
  name: 'string',
  datatype: 'string',
  shape: 'number.integer[]',
})

export type MetadataTensor = typeof MetadataTensorSchema.infer

export const MetadataModelResponseSchema = type({
  name: 'string',
  'versions?': 'string[]',
  platform: 'string',
  'inputs?': type(MetadataTensorSchema).array(),
  'outputs?': type(MetadataTensorSchema).array(),
  'properties?': type({ '[string]': 'string' }),
})

export type MetadataModelResponse = typeof MetadataModelResponseSchema.infer

export const MetadataModelErrorResponseSchema = type({ error: 'string' })

export type MetadataModelErrorResponse = typeof MetadataModelErrorResponseSchema.infer

export const ParametersSchema = type({})

export type Parameters = typeof ParametersSchema.infer

export const TensorDataSchema = scope({
  TensorDataSchema: ['TensorDataSchema | number | string | boolean', '[]'],
}).export().TensorDataSchema

export type TensorData = typeof TensorDataSchema.infer

export const RequestInputSchema = type({
  name: 'string',
  shape: 'number.integer[]',
  datatype: 'string',
  'parameters?': ParametersSchema,
  data: TensorDataSchema,
})

export type RequestInput = typeof RequestInputSchema.infer

export const RequestOutputSchema = type({ name: 'string', 'parameters?': ParametersSchema })

export type RequestOutput = typeof RequestOutputSchema.infer

export const InferenceRequestSchema = type({
  'id?': 'string',
  'parameters?': ParametersSchema,
  inputs: type(RequestInputSchema).array(),
  'outputs?': type(RequestOutputSchema).array(),
})

export type InferenceRequest = typeof InferenceRequestSchema.infer

export const ResponseOutputSchema = type({
  name: 'string',
  shape: 'number.integer[]',
  datatype: 'string',
  'parameters?': ParametersSchema,
  data: TensorDataSchema,
})

export type ResponseOutput = typeof ResponseOutputSchema.infer

export const InferenceResponseSchema = type({
  model_name: 'string',
  'model_version?': 'string',
  'id?': 'string',
  'parameters?': ParametersSchema,
  outputs: type(ResponseOutputSchema).array(),
})

export type InferenceResponse = typeof InferenceResponseSchema.infer

export const InferenceErrorResponseSchema = type({ 'error?': 'string' })

export type InferenceErrorResponse = typeof InferenceErrorResponseSchema.infer

export const getV2HealthLiveHandler = defineHandler({})

export const getV2HealthReadyHandler = defineHandler({})

export const getV2ModelsMODELNAMEVersionsMODELVERSIONReadyHandler = defineHandler({
  param: { '~standard': type({ MODEL_NAME: 'string', MODEL_VERSION: 'string' })['~standard'] },
})

export const getV2IndexHandler = defineHandler({
  response: { '~standard': MetadataServerResponseSchema['~standard'] },
})

export const getV2ModelsMODELNAMEVersionsMODELVERSIONHandler = defineHandler({
  param: { '~standard': type({ MODEL_NAME: 'string', MODEL_VERSION: 'string' })['~standard'] },
  response: { '~standard': MetadataModelResponseSchema['~standard'] },
})

export const postV2ModelsMODELNAMEVersionsMODELVERSIONInferHandler = defineHandler({
  param: { '~standard': type({ MODEL_NAME: 'string', MODEL_VERSION: 'string' })['~standard'] },
  json: { '~standard': InferenceRequestSchema['~standard'] },
  response: { '~standard': InferenceResponseSchema['~standard'] },
})
