import { Type, type Static } from 'typebox'

export const MetadataServerResponseSchema = Type.Object(
  { name: Type.String(), version: Type.String(), extensions: Type.Array(Type.String()) },
  { description: '' },
)

export type MetadataServerResponse = Static<typeof MetadataServerResponseSchema>

export const MetadataServerErrorResponseSchema = Type.Object({ error: Type.String() })

export type MetadataServerErrorResponse = Static<typeof MetadataServerErrorResponseSchema>

export const MetadataTensorSchema = Type.Object({
  name: Type.String(),
  datatype: Type.String(),
  shape: Type.Array(Type.Integer()),
})

export type MetadataTensor = Static<typeof MetadataTensorSchema>

export const MetadataModelResponseSchema = Type.Object({
  name: Type.String(),
  versions: Type.Optional(Type.Array(Type.String())),
  platform: Type.String(),
  inputs: Type.Optional(Type.Array(MetadataTensorSchema)),
  outputs: Type.Optional(Type.Array(MetadataTensorSchema)),
  properties: Type.Optional(Type.Record(Type.String(), Type.String())),
})

export type MetadataModelResponse = Static<typeof MetadataModelResponseSchema>

export const MetadataModelErrorResponseSchema = Type.Object({ error: Type.String() })

export type MetadataModelErrorResponse = Static<typeof MetadataModelErrorResponseSchema>

export const ParametersSchema = Type.Object({})

export type Parameters = Static<typeof ParametersSchema>

export const TensorDataSchema = Type.Cyclic(
  {
    TensorDataSchema: Type.Array(
      Type.Union([Type.Ref('TensorDataSchema'), Type.Number(), Type.String(), Type.Boolean()]),
    ),
  },
  'TensorDataSchema',
)

export type TensorData = Static<typeof TensorDataSchema>

export const RequestInputSchema = Type.Object({
  name: Type.String(),
  shape: Type.Array(Type.Integer()),
  datatype: Type.String(),
  parameters: Type.Optional(ParametersSchema),
  data: TensorDataSchema,
})

export type RequestInput = Static<typeof RequestInputSchema>

export const RequestOutputSchema = Type.Object({
  name: Type.String(),
  parameters: Type.Optional(ParametersSchema),
})

export type RequestOutput = Static<typeof RequestOutputSchema>

export const InferenceRequestSchema = Type.Object({
  id: Type.Optional(Type.String()),
  parameters: Type.Optional(ParametersSchema),
  inputs: Type.Array(RequestInputSchema),
  outputs: Type.Optional(Type.Array(RequestOutputSchema)),
})

export type InferenceRequest = Static<typeof InferenceRequestSchema>

export const ResponseOutputSchema = Type.Object({
  name: Type.String(),
  shape: Type.Array(Type.Integer()),
  datatype: Type.String(),
  parameters: Type.Optional(ParametersSchema),
  data: TensorDataSchema,
})

export type ResponseOutput = Static<typeof ResponseOutputSchema>

export const InferenceResponseSchema = Type.Object({
  model_name: Type.String(),
  model_version: Type.Optional(Type.String()),
  id: Type.Optional(Type.String()),
  parameters: Type.Optional(ParametersSchema),
  outputs: Type.Array(ResponseOutputSchema),
})

export type InferenceResponse = Static<typeof InferenceResponseSchema>

export const InferenceErrorResponseSchema = Type.Object({ error: Type.Optional(Type.String()) })

export type InferenceErrorResponse = Static<typeof InferenceErrorResponseSchema>
