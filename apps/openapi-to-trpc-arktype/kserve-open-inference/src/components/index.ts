import { type, scope } from 'arktype'

export const MetadataServerResponseSchema = type({
  name: 'string',
  version: 'string',
  extensions: 'string[]',
}).describe('')

export type MetadataServerResponseSchema = typeof MetadataServerResponseSchema.infer

export const MetadataServerErrorResponseSchema = type({ error: 'string' })

export type MetadataServerErrorResponseSchema = typeof MetadataServerErrorResponseSchema.infer

export const MetadataTensorSchema = type({
  name: 'string',
  datatype: 'string',
  shape: 'number.integer[]',
})

export type MetadataTensorSchema = typeof MetadataTensorSchema.infer

export const MetadataModelResponseSchema = type({
  name: 'string',
  'versions?': 'string[]',
  platform: 'string',
  'inputs?': type(MetadataTensorSchema).array(),
  'outputs?': type(MetadataTensorSchema).array(),
  'properties?': type({ '[string]': 'string' }),
})

export type MetadataModelResponseSchema = typeof MetadataModelResponseSchema.infer

export const MetadataModelErrorResponseSchema = type({ error: 'string' })

export type MetadataModelErrorResponseSchema = typeof MetadataModelErrorResponseSchema.infer

export const ParametersSchema = type({})

export type ParametersSchema = typeof ParametersSchema.infer

export const TensorDataSchema = scope({
  TensorDataSchema: ['TensorDataSchema | number | string | boolean', '[]'],
}).export().TensorDataSchema

export type TensorDataSchema = typeof TensorDataSchema.infer

export const RequestInputSchema = type({
  name: 'string',
  shape: 'number.integer[]',
  datatype: 'string',
  'parameters?': ParametersSchema,
  data: TensorDataSchema,
})

export type RequestInputSchema = typeof RequestInputSchema.infer

export const RequestOutputSchema = type({ name: 'string', 'parameters?': ParametersSchema })

export type RequestOutputSchema = typeof RequestOutputSchema.infer

export const InferenceRequestSchema = type({
  'id?': 'string',
  'parameters?': ParametersSchema,
  inputs: type(RequestInputSchema).array(),
  'outputs?': type(RequestOutputSchema).array(),
})

export type InferenceRequestSchema = typeof InferenceRequestSchema.infer

export const ResponseOutputSchema = type({
  name: 'string',
  shape: 'number.integer[]',
  datatype: 'string',
  'parameters?': ParametersSchema,
  data: TensorDataSchema,
})

export type ResponseOutputSchema = typeof ResponseOutputSchema.infer

export const InferenceResponseSchema = type({
  model_name: 'string',
  'model_version?': 'string',
  'id?': 'string',
  'parameters?': ParametersSchema,
  outputs: type(ResponseOutputSchema).array(),
})

export type InferenceResponseSchema = typeof InferenceResponseSchema.infer

export const InferenceErrorResponseSchema = type({ 'error?': 'string' })

export type InferenceErrorResponseSchema = typeof InferenceErrorResponseSchema.infer
