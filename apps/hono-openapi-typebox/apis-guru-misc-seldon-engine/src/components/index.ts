import { Type, type Static } from 'typebox'

export const AnyValueSchema = Type.Any({
  ref: 'AnyValue',
  description: 'Can be anything: string, number, array, object, etc.',
})

export type AnyValue = Static<typeof AnyValueSchema>

export const TensorSchema = Type.Object(
  {
    shape: Type.Optional(Type.Array(Type.Integer(), { maxItems: 2097152 })),
    values: Type.Optional(Type.Array(Type.Number(), { maxItems: 2097152 })),
  },
  { ref: 'Tensor', additionalProperties: false },
)

export type Tensor = Static<typeof TensorSchema>

export const TensorflowDataTypeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('DT_INVALID'),
      Type.Literal('DT_FLOAT'),
      Type.Literal('DT_DOUBLE'),
      Type.Literal('DT_INT32'),
      Type.Literal('DT_UINT8'),
      Type.Literal('DT_INT16'),
      Type.Literal('DT_INT8'),
      Type.Literal('DT_STRING'),
      Type.Literal('DT_COMPLEX64'),
      Type.Literal('DT_INT64'),
      Type.Literal('DT_BOOL'),
      Type.Literal('DT_QINT8'),
      Type.Literal('DT_QUINT8'),
      Type.Literal('DT_QINT32'),
      Type.Literal('DT_BFLOAT16'),
      Type.Literal('DT_QINT16'),
      Type.Literal('DT_QUINT16'),
      Type.Literal('DT_UINT16'),
      Type.Literal('DT_COMPLEX128'),
      Type.Literal('DT_HALF'),
      Type.Literal('DT_RESOURCE'),
      Type.Literal('DT_VARIANT'),
      Type.Literal('DT_UINT32'),
      Type.Literal('DT_UINT64'),
      Type.Literal('DT_FLOAT_REF'),
      Type.Literal('DT_DOUBLE_REF'),
      Type.Literal('DT_INT32_REF'),
      Type.Literal('DT_UINT8_REF'),
      Type.Literal('DT_INT16_REF'),
      Type.Literal('DT_INT8_REF'),
      Type.Literal('DT_STRING_REF'),
      Type.Literal('DT_COMPLEX64_REF'),
      Type.Literal('DT_INT64_REF'),
      Type.Literal('DT_BOOL_REF'),
      Type.Literal('DT_QINT8_REF'),
      Type.Literal('DT_QUINT8_REF'),
      Type.Literal('DT_QINT32_REF'),
      Type.Literal('DT_BFLOAT16_REF'),
      Type.Literal('DT_QINT16_REF'),
      Type.Literal('DT_QUINT16_REF'),
      Type.Literal('DT_UINT16_REF'),
      Type.Literal('DT_COMPLEX128_REF'),
      Type.Literal('DT_HALF_REF'),
      Type.Literal('DT_RESOURCE_REF'),
      Type.Literal('DT_VARIANT_REF'),
      Type.Literal('DT_UINT32_REF'),
      Type.Literal('DT_UINT64_REF'),
    ],
    {
      ref: 'TensorflowDataType',
      description:
        '- DT_INVALID: Not a legal value for DataType.  Used to indicate a DataType field has not been set. - DT_FLOAT: Data types that all computation devices are expected to be capable to support. - DT_FLOAT_REF: Do not use!  These are only for parameters.  Every enum above should have a corresponding value below (verified by types_test).',
      default: 'DT_INVALID',
    },
  ),
)

export type TensorflowDataType = Static<typeof TensorflowDataTypeSchema>

export const TensorflowResourceHandleProtoSchema = Type.Object(
  {
    container: Type.Optional(
      Type.String({
        pattern: '^.{1,2097152}',
        maxLength: 2097152,
        description: 'Container in which this resource is placed.',
      }),
    ),
    device: Type.Optional(
      Type.String({
        pattern: '^.{1,2097152}',
        maxLength: 2097152,
        description: 'Unique name for the device containing the resource.',
      }),
    ),
    hash_code: Type.Optional(
      Type.String({
        pattern: '^.{1,2097152}',
        maxLength: 2097152,
        description:
          'Hash code for the type of the resource. Is only valid in the same device and in the same execution.',
      }),
    ),
    maybe_type_name: Type.Optional(
      Type.String({
        pattern: '^.{1,2097152}',
        maxLength: 2097152,
        description:
          'For debug-only, the name of the type pointed to by this handle, if available.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        pattern: '^.{1,2097152}',
        maxLength: 2097152,
        description: 'Unique name of this resource.',
      }),
    ),
  },
  {
    ref: 'TensorflowResourceHandleProto',
    additionalProperties: false,
    description:
      'Protocol buffer representing a handle to a tensorflow resource. Handles are not valid across executions, but can be serialized back and forth from within a single run.',
  },
)

export type TensorflowResourceHandleProto = Static<typeof TensorflowResourceHandleProtoSchema>

export const TensorShapeProtoDimSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        pattern: '^.{1,2097152}',
        maxLength: 2097152,
        description: 'Optional name of the tensor dimension.',
      }),
    ),
    size: Type.Optional(
      Type.String({
        pattern: '^.{1,2097152}',
        maxLength: 2097152,
        description:
          'Size of the tensor in that dimension. This value must be >= -1, but values of -1 are reserved for "unknown" shapes (values of -1 mean "unknown" dimension).  Certain wrappers that work with TensorShapeProto may fail at runtime when deserializing a TensorShapeProto containing a dim value of -1.',
      }),
    ),
  },
  {
    ref: 'TensorShapeProtoDim',
    additionalProperties: false,
    description: 'One dimension of the tensor.',
  },
)

export type TensorShapeProtoDim = Static<typeof TensorShapeProtoDimSchema>

export const TensorflowTensorShapeProtoSchema = Type.Object(
  {
    dim: Type.Optional(
      Type.Array(TensorShapeProtoDimSchema, {
        maxItems: 2097152,
        description:
          'Dimensions of the tensor, such as {"input", 30}, {"output", 40} for a 30 x 40 2D tensor.  If an entry has size -1, this corresponds to a dimension of unknown size. The names are optional.\nThe order of entries in "dim" matters: It indicates the layout of the values in the tensor in-memory representation.\nThe first entry in "dim" is the outermost dimension used to layout the values, the last entry is the innermost dimension.  This matches the in-memory layout of RowMajor Eigen tensors.\nIf "dim.size()" > 0, "unknown_rank" must be false.',
      }),
    ),
    unknown_rank: Type.Optional(
      Type.Boolean({
        description:
          'If true, the number of dimensions in the shape is unknown.\nIf true, "dim.size()" must be 0.',
      }),
    ),
  },
  {
    ref: 'TensorflowTensorShapeProto',
    additionalProperties: false,
    description: 'Dimensions of a tensor.',
  },
)

export type TensorflowTensorShapeProto = Static<typeof TensorflowTensorShapeProtoSchema>

export const TensorflowTensorProtoSchema = Type.Cyclic(
  {
    TensorflowVariantTensorDataProtoSchema: Type.Object(
      {
        metadata: Type.Optional(
          Type.String({
            pattern: '^.{1,2097152}',
            maxLength: 2097152,
            description: 'Portions of the object that are not Tensors.',
          }),
        ),
        tensors: Type.Optional(
          Type.Array(Type.Ref('TensorflowTensorProtoSchema'), {
            maxItems: 2097152,
            description: 'Tensors contained within objects being serialized.',
          }),
        ),
        type_name: Type.Optional(
          Type.String({
            pattern: '^.{1,2097152}',
            maxLength: 2097152,
            description: 'Name of the type of objects being serialized.',
          }),
        ),
      },
      {
        additionalProperties: false,
        description: 'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
      },
    ),
    TensorflowTensorProtoSchema: Type.Object(
      {
        bool_val: Type.Optional(Type.Array(Type.Boolean(), { maxItems: 2097152 })),
        dcomplex_val: Type.Optional(
          Type.Array(Type.Number(), {
            maxItems: 2097152,
            description:
              'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real and imaginary parts of i-th double precision complex.',
          }),
        ),
        double_val: Type.Optional(
          Type.Array(Type.Number(), { maxItems: 2097152, description: 'DT_DOUBLE.' }),
        ),
        dtype: Type.Optional(TensorflowDataTypeSchema),
        float_val: Type.Optional(
          Type.Array(Type.Number(), { maxItems: 2097152, description: 'DT_FLOAT.' }),
        ),
        half_val: Type.Optional(
          Type.Array(Type.Integer(), {
            maxItems: 2097152,
            description:
              "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll have some pointless zero padding for each value here.",
          }),
        ),
        int64_val: Type.Optional(
          Type.Array(Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }), {
            maxItems: 2097152,
          }),
        ),
        int_val: Type.Optional(
          Type.Array(Type.Integer(), {
            maxItems: 2097152,
            description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.',
          }),
        ),
        resource_handle_val: Type.Optional(
          Type.Array(TensorflowResourceHandleProtoSchema, { maxItems: 2097152 }),
        ),
        scomplex_val: Type.Optional(
          Type.Array(Type.Number(), {
            maxItems: 2097152,
            description:
              'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real and imaginary parts of i-th single precision complex.',
          }),
        ),
        string_val: Type.Optional(
          Type.Array(Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }), {
            maxItems: 2097152,
          }),
        ),
        tensor_content: Type.Optional(
          Type.String({
            pattern: '.* maxLength: 2097152',
            description:
              'Serialized raw tensor content from either Tensor::AsProtoTensorContent or memcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation can be used for all tensor types. The purpose of this representation is to reduce serialization overhead during RPC call by avoiding serialization of many repeated small items.',
          }),
        ),
        tensor_shape: Type.Optional(TensorflowTensorShapeProtoSchema),
        uint32_val: Type.Optional(Type.Array(Type.Integer(), { maxItems: 2097152 })),
        uint64_val: Type.Optional(
          Type.Array(Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }), {
            maxItems: 2097152,
          }),
        ),
        variant_val: Type.Optional(
          Type.Array(Type.Ref('TensorflowVariantTensorDataProtoSchema'), { maxItems: 2097152 }),
        ),
        version_number: Type.Optional(
          Type.Integer({
            description:
              'Version number.\nIn version 0, if the "repeated xxx" representations contain only one element, that element is repeated to fill the shape.  This makes it easy to represent a constant Tensor with a single value.',
          }),
        ),
      },
      { additionalProperties: false, description: 'Protocol buffer representing a tensor.' },
    ),
  },
  'TensorflowTensorProtoSchema',
  { ref: 'TensorflowTensorProto' },
)

export type TensorflowTensorProto = Static<typeof TensorflowTensorProtoSchema>

export const TensorflowVariantTensorDataProtoSchema = Type.Cyclic(
  {
    TensorflowTensorProtoSchema: Type.Object(
      {
        bool_val: Type.Optional(Type.Array(Type.Boolean(), { maxItems: 2097152 })),
        dcomplex_val: Type.Optional(
          Type.Array(Type.Number(), {
            maxItems: 2097152,
            description:
              'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real and imaginary parts of i-th double precision complex.',
          }),
        ),
        double_val: Type.Optional(
          Type.Array(Type.Number(), { maxItems: 2097152, description: 'DT_DOUBLE.' }),
        ),
        dtype: Type.Optional(TensorflowDataTypeSchema),
        float_val: Type.Optional(
          Type.Array(Type.Number(), { maxItems: 2097152, description: 'DT_FLOAT.' }),
        ),
        half_val: Type.Optional(
          Type.Array(Type.Integer(), {
            maxItems: 2097152,
            description:
              "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll have some pointless zero padding for each value here.",
          }),
        ),
        int64_val: Type.Optional(
          Type.Array(Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }), {
            maxItems: 2097152,
          }),
        ),
        int_val: Type.Optional(
          Type.Array(Type.Integer(), {
            maxItems: 2097152,
            description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.',
          }),
        ),
        resource_handle_val: Type.Optional(
          Type.Array(TensorflowResourceHandleProtoSchema, { maxItems: 2097152 }),
        ),
        scomplex_val: Type.Optional(
          Type.Array(Type.Number(), {
            maxItems: 2097152,
            description:
              'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real and imaginary parts of i-th single precision complex.',
          }),
        ),
        string_val: Type.Optional(
          Type.Array(Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }), {
            maxItems: 2097152,
          }),
        ),
        tensor_content: Type.Optional(
          Type.String({
            pattern: '.* maxLength: 2097152',
            description:
              'Serialized raw tensor content from either Tensor::AsProtoTensorContent or memcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation can be used for all tensor types. The purpose of this representation is to reduce serialization overhead during RPC call by avoiding serialization of many repeated small items.',
          }),
        ),
        tensor_shape: Type.Optional(TensorflowTensorShapeProtoSchema),
        uint32_val: Type.Optional(Type.Array(Type.Integer(), { maxItems: 2097152 })),
        uint64_val: Type.Optional(
          Type.Array(Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }), {
            maxItems: 2097152,
          }),
        ),
        variant_val: Type.Optional(
          Type.Array(Type.Ref('TensorflowVariantTensorDataProtoSchema'), { maxItems: 2097152 }),
        ),
        version_number: Type.Optional(
          Type.Integer({
            description:
              'Version number.\nIn version 0, if the "repeated xxx" representations contain only one element, that element is repeated to fill the shape.  This makes it easy to represent a constant Tensor with a single value.',
          }),
        ),
      },
      { additionalProperties: false, description: 'Protocol buffer representing a tensor.' },
    ),
    TensorflowVariantTensorDataProtoSchema: Type.Object(
      {
        metadata: Type.Optional(
          Type.String({
            pattern: '^.{1,2097152}',
            maxLength: 2097152,
            description: 'Portions of the object that are not Tensors.',
          }),
        ),
        tensors: Type.Optional(
          Type.Array(Type.Ref('TensorflowTensorProtoSchema'), {
            maxItems: 2097152,
            description: 'Tensors contained within objects being serialized.',
          }),
        ),
        type_name: Type.Optional(
          Type.String({
            pattern: '^.{1,2097152}',
            maxLength: 2097152,
            description: 'Name of the type of objects being serialized.',
          }),
        ),
      },
      {
        additionalProperties: false,
        description: 'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
      },
    ),
  },
  'TensorflowVariantTensorDataProtoSchema',
  { ref: 'TensorflowVariantTensorDataProto' },
)

export type TensorflowVariantTensorDataProto = Static<typeof TensorflowVariantTensorDataProtoSchema>

export const DefaultDataSchema = Type.Object(
  {
    names: Type.Optional(
      Type.Array(Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }), {
        maxItems: 2097152,
      }),
    ),
    ndarray: Type.Optional(Type.Array(AnyValueSchema, { maxItems: 2097152 })),
    tensor: Type.Optional(TensorSchema),
    tftensor: Type.Optional(TensorflowTensorProtoSchema),
  },
  { ref: 'DefaultData', additionalProperties: false },
)

export type DefaultData = Static<typeof DefaultDataSchema>

export const MetricTypeSchema = Type.Optional(
  Type.Union([Type.Literal('COUNTER'), Type.Literal('GAUGE'), Type.Literal('TIMER')], {
    ref: 'MetricType',
    default: 'COUNTER',
  }),
)

export type MetricType = Static<typeof MetricTypeSchema>

export const MetricSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 })),
    type: Type.Optional(MetricTypeSchema),
    value: Type.Optional(Type.Number()),
  },
  { ref: 'Metric', additionalProperties: false },
)

export type Metric = Static<typeof MetricSchema>

export const MetaSchema = Type.Object(
  {
    metrics: Type.Optional(Type.Array(MetricSchema, { maxItems: 2097152 })),
    puid: Type.Optional(Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 })),
    requestPath: Type.Optional(
      Type.Record(Type.String(), Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }), {
        examples: [{ classifier: 'seldonio/mock_classifier:1.0' }],
      }),
    ),
    routing: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), { examples: [{ router1: 1 }] }),
    ),
    tags: Type.Optional(
      Type.Record(Type.String(), AnyValueSchema, { examples: [{ mytag: 'myvalue' }] }),
    ),
  },
  { ref: 'Meta', additionalProperties: false },
)

export type Meta = Static<typeof MetaSchema>

export const StatusStatusFlagSchema = Type.Optional(
  Type.Union([Type.Literal('SUCCESS'), Type.Literal('FAILURE')], {
    ref: 'StatusStatusFlag',
    default: 'SUCCESS',
  }),
)

export type StatusStatusFlag = Static<typeof StatusStatusFlagSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    info: Type.Optional(Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 })),
    reason: Type.Optional(Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 })),
    status: Type.Optional(StatusStatusFlagSchema),
  },
  { ref: 'Status', additionalProperties: false },
)

export type Status = Static<typeof StatusSchema>

export const SeldonMessageSchema = Type.Object(
  {
    binData: Type.Optional(Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 })),
    data: Type.Optional(DefaultDataSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.Optional(StatusSchema),
    strData: Type.Optional(Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 })),
  },
  { ref: 'SeldonMessage', additionalProperties: false },
)

export type SeldonMessage = Static<typeof SeldonMessageSchema>

export const FeedbackSchema = Type.Object(
  {
    request: Type.Optional(SeldonMessageSchema),
    response: Type.Optional(SeldonMessageSchema),
    reward: Type.Optional(Type.Number()),
    truth: Type.Optional(SeldonMessageSchema),
  },
  { ref: 'Feedback', additionalProperties: false },
)

export type Feedback = Static<typeof FeedbackSchema>

export const SeldonMessageListSchema = Type.Object(
  { seldonMessages: Type.Optional(Type.Array(SeldonMessageSchema, { maxItems: 2097152 })) },
  { ref: 'SeldonMessageList', additionalProperties: false },
)

export type SeldonMessageList = Static<typeof SeldonMessageListSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
