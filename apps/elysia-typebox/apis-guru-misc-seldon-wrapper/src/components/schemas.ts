import { t } from 'elysia'

export const AnyValueSchema = t.Unknown()

export const TensorSchema = t.Object({
  shape: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  values: t.Optional(t.Array(t.Number({ format: 'double' }))),
})

export const TensorflowDataTypeSchema = t.UnionEnum(
  [
    'DT_INVALID',
    'DT_FLOAT',
    'DT_DOUBLE',
    'DT_INT32',
    'DT_UINT8',
    'DT_INT16',
    'DT_INT8',
    'DT_STRING',
    'DT_COMPLEX64',
    'DT_INT64',
    'DT_BOOL',
    'DT_QINT8',
    'DT_QUINT8',
    'DT_QINT32',
    'DT_BFLOAT16',
    'DT_QINT16',
    'DT_QUINT16',
    'DT_UINT16',
    'DT_COMPLEX128',
    'DT_HALF',
    'DT_RESOURCE',
    'DT_VARIANT',
    'DT_UINT32',
    'DT_UINT64',
    'DT_FLOAT_REF',
    'DT_DOUBLE_REF',
    'DT_INT32_REF',
    'DT_UINT8_REF',
    'DT_INT16_REF',
    'DT_INT8_REF',
    'DT_STRING_REF',
    'DT_COMPLEX64_REF',
    'DT_INT64_REF',
    'DT_BOOL_REF',
    'DT_QINT8_REF',
    'DT_QUINT8_REF',
    'DT_QINT32_REF',
    'DT_BFLOAT16_REF',
    'DT_QINT16_REF',
    'DT_QUINT16_REF',
    'DT_UINT16_REF',
    'DT_COMPLEX128_REF',
    'DT_HALF_REF',
    'DT_RESOURCE_REF',
    'DT_VARIANT_REF',
    'DT_UINT32_REF',
    'DT_UINT64_REF',
  ],
  {
    title: 'LINT.IfChange',
    description:
      '- DT_INVALID: Not a legal value for DataType.  Used to indicate a DataType field\nhas not been set.\n - DT_FLOAT: Data types that all computation devices are expected to be\ncapable to support.\n - DT_FLOAT_REF: Do not use!  These are only for parameters.  Every enum above\nshould have a corresponding value below (verified by types_test).',
    default: 'DT_INVALID',
  },
)

export const TensorflowResourceHandleProtoSchema = t.Object(
  {
    container: t.Optional(t.String({ description: 'Container in which this resource is placed.' })),
    device: t.Optional(
      t.String({ description: 'Unique name for the device containing the resource.' }),
    ),
    hash_code: t.Optional(
      t.String({
        description:
          'Hash code for the type of the resource. Is only valid in the same device\nand in the same execution.',
      }),
    ),
    maybe_type_name: t.Optional(
      t.String({
        description:
          'For debug-only, the name of the type pointed to by this handle, if\navailable.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Unique name of this resource.' })),
  },
  {
    description:
      'Protocol buffer representing a handle to a tensorflow resource. Handles are\nnot valid across executions, but can be serialized back and forth from within\na single run.',
  },
)

export const TensorShapeProtoDimSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Optional name of the tensor dimension.' })),
    size: t.Optional(
      t.String({
        description:
          'Size of the tensor in that dimension.\nThis value must be >= -1, but values of -1 are reserved for "unknown"\nshapes (values of -1 mean "unknown" dimension).  Certain wrappers\nthat work with TensorShapeProto may fail at runtime when deserializing\na TensorShapeProto containing a dim value of -1.',
      }),
    ),
  },
  { description: 'One dimension of the tensor.' },
)

export const TensorflowTensorShapeProtoSchema = t.Object(
  {
    dim: t.Optional(
      t.Array(TensorShapeProtoDimSchema, {
        description:
          'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
      }),
    ),
    unknown_rank: t.Optional(
      t.Boolean({
        format: 'boolean',
        description:
          'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
      }),
    ),
  },
  { description: 'Dimensions of a tensor.' },
)

export const TensorflowTensorProtoSchema = t.Recursive((Self) =>
  t.Object(
    {
      bool_val: t.Optional(t.Array(t.Boolean({ format: 'boolean' }), { title: 'DT_BOOL' })),
      dcomplex_val: t.Optional(
        t.Array(t.Number({ format: 'double' }), {
          description:
            'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
        }),
      ),
      double_val: t.Optional(
        t.Array(t.Number({ format: 'double' }), { description: 'DT_DOUBLE.' }),
      ),
      dtype: t.Optional(TensorflowDataTypeSchema),
      float_val: t.Optional(t.Array(t.Number({ format: 'float' }), { description: 'DT_FLOAT.' })),
      half_val: t.Optional(
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description:
            "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
        }),
      ),
      int64_val: t.Optional(t.Array(t.String(), { title: 'DT_INT64' })),
      int_val: t.Optional(
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.',
        }),
      ),
      resource_handle_val: t.Optional(
        t.Array(TensorflowResourceHandleProtoSchema, { title: 'DT_RESOURCE' }),
      ),
      scomplex_val: t.Optional(
        t.Array(t.Number({ format: 'float' }), {
          description:
            'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
        }),
      ),
      string_val: t.Optional(t.Array(t.String({ format: 'byte' }), { title: 'DT_STRING' })),
      tensor_content: t.Optional(
        t.String({
          format: 'byte',
          description:
            'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
        }),
      ),
      tensor_shape: t.Optional(TensorflowTensorShapeProtoSchema),
      uint32_val: t.Optional(
        t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { title: 'DT_UINT32' }),
      ),
      uint64_val: t.Optional(t.Array(t.String(), { title: 'DT_UINT64' })),
      variant_val: t.Optional(
        t.Array(
          t.Object(
            {
              metadata: t.Optional(
                t.String({
                  format: 'byte',
                  description: 'Portions of the object that are not Tensors.',
                }),
              ),
              tensors: t.Optional(
                t.Array(Self, {
                  description: 'Tensors contained within objects being serialized.',
                }),
              ),
              type_name: t.Optional(
                t.String({ description: 'Name of the type of objects being serialized.' }),
              ),
            },
            {
              description:
                'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
            },
          ),
          { title: 'DT_VARIANT' },
        ),
      ),
      version_number: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
        }),
      ),
    },
    { description: 'Protocol buffer representing a tensor.' },
  ),
)

export const TensorflowVariantTensorDataProtoSchema = t.Object(
  {
    metadata: t.Optional(
      t.String({ format: 'byte', description: 'Portions of the object that are not Tensors.' }),
    ),
    tensors: t.Optional(
      t.Array(TensorflowTensorProtoSchema, {
        description: 'Tensors contained within objects being serialized.',
      }),
    ),
    type_name: t.Optional(
      t.String({ description: 'Name of the type of objects being serialized.' }),
    ),
  },
  { description: 'Protocol buffer representing the serialization format of DT_VARIANT tensors.' },
)

export const DefaultDataSchema = t.Object({
  names: t.Optional(t.Array(t.String())),
  ndarry: t.Optional(t.Array(AnyValueSchema)),
  tensor: t.Optional(TensorSchema),
  tftensor: t.Optional(TensorflowTensorProtoSchema),
})

export const MetricTypeSchema = t.UnionEnum(['COUNTER', 'GAUGE', 'TIMER'], { default: 'COUNTER' })

export const MetricSchema = t.Object({
  key: t.Optional(t.String()),
  type: t.Optional(MetricTypeSchema),
  value: t.Optional(t.Number({ format: 'float' })),
})

export const MetaSchema = t.Object({
  metrics: t.Optional(t.Array(MetricSchema)),
  puid: t.Optional(t.String()),
  requestPath: t.Optional(
    t.Record(t.String(), t.String(), { example: { classifier: 'seldonio/mock_classifier:1.0' } }),
  ),
  routing: t.Optional(
    t.Record(
      t.String(),
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      { example: { router1: 1 } },
    ),
  ),
  tags: t.Optional(t.Record(t.String(), AnyValueSchema, { example: { mytag: 'myvalue' } })),
})

export const StatusStatusFlagSchema = t.UnionEnum(['SUCCESS', 'FAILURE'], { default: 'SUCCESS' })

export const StatusSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  info: t.Optional(t.String()),
  reason: t.Optional(t.String()),
  status: t.Optional(StatusStatusFlagSchema),
})

export const SeldonMessageSchema = t.Object({
  binData: t.Optional(t.String({ format: 'byte' })),
  data: t.Optional(DefaultDataSchema),
  meta: t.Optional(MetaSchema),
  status: t.Optional(StatusSchema),
  strData: t.Optional(t.String()),
})

export const FeedbackSchema = t.Object({
  request: t.Optional(SeldonMessageSchema),
  response: t.Optional(SeldonMessageSchema),
  reward: t.Optional(t.Number({ format: 'float' })),
  truth: t.Optional(SeldonMessageSchema),
})

export const SeldonMessageListSchema = t.Object({
  seldonMessages: t.Optional(t.Array(SeldonMessageSchema)),
})
