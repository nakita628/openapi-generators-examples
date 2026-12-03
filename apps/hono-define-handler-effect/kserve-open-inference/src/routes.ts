import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const MetadataServerResponseSchema = Schema.Struct({
  name: Schema.String,
  version: Schema.String,
  extensions: Schema.Array(Schema.String),
}).annotate({ description: '' })

export type MetadataServerResponse = Schema.Schema.Type<typeof MetadataServerResponseSchema>

export const MetadataServerErrorResponseSchema = Schema.Struct({ error: Schema.String })

export type MetadataServerErrorResponse = Schema.Schema.Type<
  typeof MetadataServerErrorResponseSchema
>

export const MetadataTensorSchema = Schema.Struct({
  name: Schema.String,
  datatype: Schema.String,
  shape: Schema.Array(Schema.Number.check(Schema.isInt())),
})

export type MetadataTensor = Schema.Schema.Type<typeof MetadataTensorSchema>

export const MetadataModelResponseSchema = Schema.Struct({
  name: Schema.String,
  versions: Schema.optionalKey(Schema.Array(Schema.String)),
  platform: Schema.String,
  inputs: Schema.optionalKey(Schema.Array(MetadataTensorSchema)),
  outputs: Schema.optionalKey(Schema.Array(MetadataTensorSchema)),
  properties: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type MetadataModelResponse = Schema.Schema.Type<typeof MetadataModelResponseSchema>

export const MetadataModelErrorResponseSchema = Schema.Struct({ error: Schema.String })

export type MetadataModelErrorResponse = Schema.Schema.Type<typeof MetadataModelErrorResponseSchema>

export const ParametersSchema = Schema.Struct({})

export type Parameters = Schema.Schema.Type<typeof ParametersSchema>

type TensorDataType = readonly (TensorDataType | number | string | boolean)[]

export const TensorDataSchema: Schema.Codec<TensorDataType, unknown> = Schema.Array(
  Schema.Union([
    Schema.suspend(() => TensorDataSchema),
    Schema.Number,
    Schema.String,
    Schema.Boolean,
  ]),
)

export type TensorData = Schema.Schema.Type<typeof TensorDataSchema>

export const RequestInputSchema = Schema.Struct({
  name: Schema.String,
  shape: Schema.Array(Schema.Number.check(Schema.isInt())),
  datatype: Schema.String,
  parameters: Schema.optionalKey(ParametersSchema),
  data: TensorDataSchema,
})

export type RequestInput = Schema.Schema.Type<typeof RequestInputSchema>

export const RequestOutputSchema = Schema.Struct({
  name: Schema.String,
  parameters: Schema.optionalKey(ParametersSchema),
})

export type RequestOutput = Schema.Schema.Type<typeof RequestOutputSchema>

export const InferenceRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  parameters: Schema.optionalKey(ParametersSchema),
  inputs: Schema.Array(RequestInputSchema),
  outputs: Schema.optionalKey(Schema.Array(RequestOutputSchema)),
})

export type InferenceRequest = Schema.Schema.Type<typeof InferenceRequestSchema>

export const ResponseOutputSchema = Schema.Struct({
  name: Schema.String,
  shape: Schema.Array(Schema.Number.check(Schema.isInt())),
  datatype: Schema.String,
  parameters: Schema.optionalKey(ParametersSchema),
  data: TensorDataSchema,
})

export type ResponseOutput = Schema.Schema.Type<typeof ResponseOutputSchema>

export const InferenceResponseSchema = Schema.Struct({
  model_name: Schema.String,
  model_version: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  parameters: Schema.optionalKey(ParametersSchema),
  outputs: Schema.Array(ResponseOutputSchema),
})

export type InferenceResponse = Schema.Schema.Type<typeof InferenceResponseSchema>

export const InferenceErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String),
})

export type InferenceErrorResponse = Schema.Schema.Type<typeof InferenceErrorResponseSchema>

export const getV2HealthLiveHandler = defineHandler({})

export const getV2HealthReadyHandler = defineHandler({})

export const getV2ModelsMODELNAMEVersionsMODELVERSIONReadyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ MODEL_NAME: Schema.String, MODEL_VERSION: Schema.String }),
  ),
})

export const getV2IndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MetadataServerResponseSchema),
})

export const getV2ModelsMODELNAMEVersionsMODELVERSIONHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ MODEL_NAME: Schema.String, MODEL_VERSION: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(MetadataModelResponseSchema),
})

export const postV2ModelsMODELNAMEVersionsMODELVERSIONInferHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ MODEL_NAME: Schema.String, MODEL_VERSION: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(InferenceRequestSchema),
  response: Schema.toStandardSchemaV1(InferenceResponseSchema),
})
