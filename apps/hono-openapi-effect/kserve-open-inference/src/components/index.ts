import { Schema } from 'effect'

export const MetadataServerResponseSchema = Schema.Struct({
  name: Schema.String,
  version: Schema.String,
  extensions: Schema.Array(Schema.String),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'metadata_server_response' })

export type MetadataServerResponse = Schema.Schema.Type<typeof MetadataServerResponseSchema>

export const MetadataServerErrorResponseSchema = Schema.Struct({ error: Schema.String }).annotate({
  identifier: 'metadata_server_error_response',
})

export type MetadataServerErrorResponse = Schema.Schema.Type<
  typeof MetadataServerErrorResponseSchema
>

export const MetadataTensorSchema = Schema.Struct({
  name: Schema.String,
  datatype: Schema.String,
  shape: Schema.Array(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'metadata_tensor' })

export type MetadataTensor = Schema.Schema.Type<typeof MetadataTensorSchema>

export const MetadataModelResponseSchema = Schema.Struct({
  name: Schema.String,
  versions: Schema.optionalKey(Schema.Array(Schema.String)),
  platform: Schema.String,
  inputs: Schema.optionalKey(Schema.Array(MetadataTensorSchema)),
  outputs: Schema.optionalKey(Schema.Array(MetadataTensorSchema)),
  properties: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ identifier: 'metadata_model_response' })

export type MetadataModelResponse = Schema.Schema.Type<typeof MetadataModelResponseSchema>

export const MetadataModelErrorResponseSchema = Schema.Struct({ error: Schema.String }).annotate({
  identifier: 'metadata_model_error_response',
})

export type MetadataModelErrorResponse = Schema.Schema.Type<typeof MetadataModelErrorResponseSchema>

export const ParametersSchema = Schema.Struct({}).annotate({ identifier: 'parameters' })

export type Parameters = Schema.Schema.Type<typeof ParametersSchema>

type TensorDataType = readonly (TensorDataType | number | string | boolean)[]

export const TensorDataSchema: Schema.Codec<TensorDataType, unknown> = Schema.Array(
  Schema.Union([
    Schema.suspend(() => TensorDataSchema),
    Schema.Number,
    Schema.String,
    Schema.Boolean,
  ]),
).annotate({ identifier: 'tensor_data' })

export type TensorData = Schema.Schema.Type<typeof TensorDataSchema>

export const RequestInputSchema = Schema.Struct({
  name: Schema.String,
  shape: Schema.Array(Schema.Number.check(Schema.isInt())),
  datatype: Schema.String,
  parameters: Schema.optionalKey(ParametersSchema),
  data: TensorDataSchema,
}).annotate({ identifier: 'request_input' })

export type RequestInput = Schema.Schema.Type<typeof RequestInputSchema>

export const RequestOutputSchema = Schema.Struct({
  name: Schema.String,
  parameters: Schema.optionalKey(ParametersSchema),
}).annotate({ identifier: 'request_output' })

export type RequestOutput = Schema.Schema.Type<typeof RequestOutputSchema>

export const InferenceRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  parameters: Schema.optionalKey(ParametersSchema),
  inputs: Schema.Array(RequestInputSchema),
  outputs: Schema.optionalKey(Schema.Array(RequestOutputSchema)),
}).annotate({ identifier: 'inference_request' })

export type InferenceRequest = Schema.Schema.Type<typeof InferenceRequestSchema>

export const ResponseOutputSchema = Schema.Struct({
  name: Schema.String,
  shape: Schema.Array(Schema.Number.check(Schema.isInt())),
  datatype: Schema.String,
  parameters: Schema.optionalKey(ParametersSchema),
  data: TensorDataSchema,
}).annotate({ identifier: 'response_output' })

export type ResponseOutput = Schema.Schema.Type<typeof ResponseOutputSchema>

export const InferenceResponseSchema = Schema.Struct({
  model_name: Schema.String,
  model_version: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  parameters: Schema.optionalKey(ParametersSchema),
  outputs: Schema.Array(ResponseOutputSchema),
}).annotate({ identifier: 'inference_response' })

export type InferenceResponse = Schema.Schema.Type<typeof InferenceResponseSchema>

export const InferenceErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'inference_error_response' })

export type InferenceErrorResponse = Schema.Schema.Type<typeof InferenceErrorResponseSchema>
