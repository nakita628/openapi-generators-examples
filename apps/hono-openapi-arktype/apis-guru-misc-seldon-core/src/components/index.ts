import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AnyValueSchema = type('unknown')
  .describe('Can be anything: string, number, array, object, etc.')
  .configure({ ref: 'AnyValue' })

export type AnyValue = typeof AnyValueSchema.infer

export const TensorSchema = type({
  'shape?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'values?': 'number[]',
}).configure({ ref: 'Tensor' })

export type Tensor = typeof TensorSchema.infer

export const TensorflowDataTypeSchema = type
  .enumerated(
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
  )
  .describe(
    '- DT_INVALID: Not a legal value for DataType.  Used to indicate a DataType field\nhas not been set.\n - DT_FLOAT: Data types that all computation devices are expected to be\ncapable to support.\n - DT_FLOAT_REF: Do not use!  These are only for parameters.  Every enum above\nshould have a corresponding value below (verified by types_test).',
  )
  .configure({ ref: 'TensorflowDataType' })

export type TensorflowDataType = typeof TensorflowDataTypeSchema.infer

export const TensorflowResourceHandleProtoSchema = type({
  'container?': type('string').describe('Container in which this resource is placed.'),
  'device?': type('string').describe('Unique name for the device containing the resource.'),
  'hash_code?': type('string').describe(
    'Hash code for the type of the resource. Is only valid in the same device\nand in the same execution.',
  ),
  'maybe_type_name?': type('string').describe(
    'For debug-only, the name of the type pointed to by this handle, if\navailable.',
  ),
  'name?': type('string').describe('Unique name of this resource.'),
})
  .describe(
    'Protocol buffer representing a handle to a tensorflow resource. Handles are\nnot valid across executions, but can be serialized back and forth from within\na single run.',
  )
  .configure({ ref: 'TensorflowResourceHandleProto' })

export type TensorflowResourceHandleProto = typeof TensorflowResourceHandleProtoSchema.infer

export const TensorShapeProtoDimSchema = type({
  'name?': type('string').describe('Optional name of the tensor dimension.'),
  'size?': type('string').describe(
    'Size of the tensor in that dimension.\nThis value must be >= -1, but values of -1 are reserved for "unknown"\nshapes (values of -1 mean "unknown" dimension).  Certain wrappers\nthat work with TensorShapeProto may fail at runtime when deserializing\na TensorShapeProto containing a dim value of -1.',
  ),
})
  .describe('One dimension of the tensor.')
  .configure({ ref: 'TensorShapeProtoDim' })

export type TensorShapeProtoDim = typeof TensorShapeProtoDimSchema.infer

export const TensorflowTensorShapeProtoSchema = type({
  'dim?': type(TensorShapeProtoDimSchema)
    .array()
    .describe(
      'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
    ),
  'unknown_rank?': type('boolean').describe(
    'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
  ),
})
  .describe('Dimensions of a tensor.')
  .configure({ ref: 'TensorflowTensorShapeProto' })

export type TensorflowTensorShapeProto = typeof TensorflowTensorShapeProtoSchema.infer

export const TensorflowTensorProtoSchema = scope({
  TensorflowDataTypeSchema: TensorflowDataTypeSchema,
  TensorflowResourceHandleProtoSchema: TensorflowResourceHandleProtoSchema,
  TensorflowTensorShapeProtoSchema: TensorflowTensorShapeProtoSchema,
  TensorflowVariantTensorDataProtoSchema: [
    {
      'metadata?': ['string', '@', 'Portions of the object that are not Tensors.'],
      'tensors?': [
        'TensorflowTensorProtoSchema[]',
        '@',
        'Tensors contained within objects being serialized.',
      ],
      'type_name?': ['string', '@', 'Name of the type of objects being serialized.'],
    },
    '@',
    'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
  ],
  TensorflowTensorProtoSchema: [
    {
      'bool_val?': 'boolean[]',
      'dcomplex_val?': [
        'number[]',
        '@',
        'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
      ],
      'double_val?': ['number[]', '@', 'DT_DOUBLE.'],
      'dtype?': 'TensorflowDataTypeSchema',
      'float_val?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      )
        .array()
        .describe('DT_FLOAT.'),
      'half_val?': [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        '@',
        "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
      ],
      'int64_val?': 'string[]',
      'int_val?': [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        '@',
        'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.',
      ],
      'resource_handle_val?': 'TensorflowResourceHandleProtoSchema[]',
      'scomplex_val?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      )
        .array()
        .describe(
          'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
        ),
      'string_val?': 'string[]',
      'tensor_content?': [
        'string',
        '@',
        'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
      ],
      'tensor_shape?': [
        'TensorflowTensorShapeProtoSchema',
        '@',
        'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
      ],
      'uint32_val?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).array(),
      'uint64_val?': 'string[]',
      'variant_val?': 'TensorflowVariantTensorDataProtoSchema[]',
      'version_number?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
      ],
    },
    '@',
    'Protocol buffer representing a tensor.',
  ],
})
  .export()
  .TensorflowTensorProtoSchema.configure({ ref: 'TensorflowTensorProto' })

export type TensorflowTensorProto = typeof TensorflowTensorProtoSchema.infer

export const TensorflowVariantTensorDataProtoSchema = scope({
  TensorflowDataTypeSchema: TensorflowDataTypeSchema,
  TensorflowResourceHandleProtoSchema: TensorflowResourceHandleProtoSchema,
  TensorflowTensorShapeProtoSchema: TensorflowTensorShapeProtoSchema,
  TensorflowVariantTensorDataProtoSchema: [
    {
      'metadata?': ['string', '@', 'Portions of the object that are not Tensors.'],
      'tensors?': [
        'TensorflowTensorProtoSchema[]',
        '@',
        'Tensors contained within objects being serialized.',
      ],
      'type_name?': ['string', '@', 'Name of the type of objects being serialized.'],
    },
    '@',
    'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
  ],
  TensorflowTensorProtoSchema: [
    {
      'bool_val?': 'boolean[]',
      'dcomplex_val?': [
        'number[]',
        '@',
        'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
      ],
      'double_val?': ['number[]', '@', 'DT_DOUBLE.'],
      'dtype?': 'TensorflowDataTypeSchema',
      'float_val?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      )
        .array()
        .describe('DT_FLOAT.'),
      'half_val?': [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        '@',
        "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
      ],
      'int64_val?': 'string[]',
      'int_val?': [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        '@',
        'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.',
      ],
      'resource_handle_val?': 'TensorflowResourceHandleProtoSchema[]',
      'scomplex_val?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      )
        .array()
        .describe(
          'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
        ),
      'string_val?': 'string[]',
      'tensor_content?': [
        'string',
        '@',
        'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
      ],
      'tensor_shape?': [
        'TensorflowTensorShapeProtoSchema',
        '@',
        'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
      ],
      'uint32_val?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).array(),
      'uint64_val?': 'string[]',
      'variant_val?': 'TensorflowVariantTensorDataProtoSchema[]',
      'version_number?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
      ],
    },
    '@',
    'Protocol buffer representing a tensor.',
  ],
})
  .export()
  .TensorflowVariantTensorDataProtoSchema.configure({ ref: 'TensorflowVariantTensorDataProto' })

export type TensorflowVariantTensorDataProto = typeof TensorflowVariantTensorDataProtoSchema.infer

export const DefaultDataSchema = type({
  'names?': 'string[]',
  'ndarry?': type(AnyValueSchema).array(),
  'tensor?': TensorSchema,
  'tftensor?': TensorflowTensorProtoSchema,
}).configure({ ref: 'DefaultData' })

export type DefaultData = typeof DefaultDataSchema.infer

export const MetricTypeSchema = type("'COUNTER' | 'GAUGE' | 'TIMER'").configure({
  ref: 'MetricType',
})

export type MetricType = typeof MetricTypeSchema.infer

export const MetricSchema = type({
  'key?': 'string',
  'type?': MetricTypeSchema,
  'value?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).configure({ ref: 'Metric' })

export type Metric = typeof MetricSchema.infer

export const MetaSchema = type({
  'metrics?': type(MetricSchema).array(),
  'puid?': 'string',
  'requestPath?': type({ '[string]': 'string' }),
  'routing?': type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
  'tags?': type({ '[string]': AnyValueSchema }),
}).configure({ ref: 'Meta' })

export type Meta = typeof MetaSchema.infer

export const StatusStatusFlagSchema = type("'SUCCESS' | 'FAILURE'").configure({
  ref: 'StatusStatusFlag',
})

export type StatusStatusFlag = typeof StatusStatusFlagSchema.infer

export const StatusSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'info?': 'string',
  'reason?': 'string',
  'status?': StatusStatusFlagSchema,
}).configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const SeldonMessageSchema = type({
  'binData?': 'string',
  'data?': DefaultDataSchema,
  'meta?': MetaSchema,
  'status?': StatusSchema,
  'strData?': 'string',
}).configure({ ref: 'SeldonMessage' })

export type SeldonMessage = typeof SeldonMessageSchema.infer

export const FeedbackSchema = type({
  'request?': SeldonMessageSchema,
  'response?': SeldonMessageSchema,
  'reward?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'truth?': SeldonMessageSchema,
}).configure({ ref: 'Feedback' })

export type Feedback = typeof FeedbackSchema.infer

export const SeldonMessageListSchema = type({
  'seldonMessages?': type(SeldonMessageSchema).array(),
}).configure({ ref: 'SeldonMessageList' })

export type SeldonMessageList = typeof SeldonMessageListSchema.infer
