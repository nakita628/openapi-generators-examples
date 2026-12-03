import { t } from 'elysia'

export const MetadataServerResponseSchema = t.Object(
  { name: t.String(), version: t.String(), extensions: t.Array(t.String()) },
  { title: 'metadata_server_response', description: '' },
)

export const MetadataServerErrorResponseSchema = t.Object(
  { error: t.String() },
  { title: 'metadata_server_error_response' },
)

export const MetadataTensorSchema = t.Object(
  {
    name: t.String(),
    datatype: t.String(),
    shape: t.Array(t.Integer({ maximum: 9007199254740991 })),
  },
  { title: 'metadata_tensor' },
)

export const MetadataModelResponseSchema = t.Object(
  {
    name: t.String(),
    versions: t.Optional(t.Array(t.String())),
    platform: t.String(),
    inputs: t.Optional(t.Array(MetadataTensorSchema)),
    outputs: t.Optional(t.Array(MetadataTensorSchema)),
    properties: t.Optional(t.Record(t.String(), t.String())),
  },
  { title: 'metadata_model_response' },
)

export const MetadataModelErrorResponseSchema = t.Object(
  { error: t.String() },
  { title: 'metadata_model_error_response' },
)

export const ParametersSchema = t.Object({}, { title: 'parameters' })

export const TensorDataSchema = t.Recursive((Self) =>
  t.Array(t.Union([Self, t.Number(), t.String(), t.Boolean()]), { title: 'tensor_data' }),
)

export const RequestInputSchema = t.Object(
  {
    name: t.String(),
    shape: t.Array(t.Integer({ maximum: 9007199254740991 })),
    datatype: t.String(),
    parameters: t.Optional(ParametersSchema),
    data: TensorDataSchema,
  },
  { title: 'request_input' },
)

export const RequestOutputSchema = t.Object(
  { name: t.String(), parameters: t.Optional(ParametersSchema) },
  { title: 'request_output' },
)

export const InferenceRequestSchema = t.Object(
  {
    id: t.Optional(t.String()),
    parameters: t.Optional(ParametersSchema),
    inputs: t.Array(RequestInputSchema),
    outputs: t.Optional(t.Array(RequestOutputSchema)),
  },
  { title: 'inference_request' },
)

export const ResponseOutputSchema = t.Object(
  {
    name: t.String(),
    shape: t.Array(t.Integer({ maximum: 9007199254740991 })),
    datatype: t.String(),
    parameters: t.Optional(ParametersSchema),
    data: TensorDataSchema,
  },
  { title: 'response_output' },
)

export const InferenceResponseSchema = t.Object(
  {
    model_name: t.String(),
    model_version: t.Optional(t.String()),
    id: t.Optional(t.String()),
    parameters: t.Optional(ParametersSchema),
    outputs: t.Array(ResponseOutputSchema),
  },
  { title: 'inference_response' },
)

export const InferenceErrorResponseSchema = t.Object(
  { error: t.Optional(t.String()) },
  { title: 'inference_error_response' },
)
