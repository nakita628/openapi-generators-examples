import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AnyValueSchema = type('unknown').describe(
  'Can be anything: string, number, array, object, etc.',
)

export type AnyValue = typeof AnyValueSchema.infer

export const TensorSchema = type({
  'shape?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).and(
    type('unknown[] <= 2097152'),
  ),
  'values?': type('number[]').and(type('unknown[] <= 2097152')),
  '+': 'reject',
})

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
    '- DT_INVALID: Not a legal value for DataType.  Used to indicate a DataType field has not been set. - DT_FLOAT: Data types that all computation devices are expected to be capable to support. - DT_FLOAT_REF: Do not use!  These are only for parameters.  Every enum above should have a corresponding value below (verified by types_test).',
  )

export type TensorflowDataType = typeof TensorflowDataTypeSchema.infer

export const TensorflowResourceHandleProtoSchema = type({
  'container?': type('string')
    .and(/^.{1,2097152}/)
    .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'))
    .describe('Container in which this resource is placed.'),
  'device?': type('string')
    .and(/^.{1,2097152}/)
    .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'))
    .describe('Unique name for the device containing the resource.'),
  'hash_code?': type('string')
    .and(/^.{1,2097152}/)
    .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'))
    .describe(
      'Hash code for the type of the resource. Is only valid in the same device and in the same execution.',
    ),
  'maybe_type_name?': type('string')
    .and(/^.{1,2097152}/)
    .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'))
    .describe('For debug-only, the name of the type pointed to by this handle, if available.'),
  'name?': type('string')
    .and(/^.{1,2097152}/)
    .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'))
    .describe('Unique name of this resource.'),
  '+': 'reject',
}).describe(
  'Protocol buffer representing a handle to a tensorflow resource. Handles are not valid across executions, but can be serialized back and forth from within a single run.',
)

export type TensorflowResourceHandleProto = typeof TensorflowResourceHandleProtoSchema.infer

export const TensorShapeProtoDimSchema = type({
  'name?': type('string')
    .and(/^.{1,2097152}/)
    .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'))
    .describe('Optional name of the tensor dimension.'),
  'size?': type('string')
    .and(/^.{1,2097152}/)
    .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'))
    .describe(
      'Size of the tensor in that dimension. This value must be >= -1, but values of -1 are reserved for "unknown" shapes (values of -1 mean "unknown" dimension).  Certain wrappers that work with TensorShapeProto may fail at runtime when deserializing a TensorShapeProto containing a dim value of -1.',
    ),
  '+': 'reject',
}).describe('One dimension of the tensor.')

export type TensorShapeProtoDim = typeof TensorShapeProtoDimSchema.infer

export const TensorflowTensorShapeProtoSchema = type({
  'dim?': type(type(TensorShapeProtoDimSchema).array())
    .and(type('unknown[] <= 2097152'))
    .describe(
      'Dimensions of the tensor, such as {"input", 30}, {"output", 40} for a 30 x 40 2D tensor.  If an entry has size -1, this corresponds to a dimension of unknown size. The names are optional.\nThe order of entries in "dim" matters: It indicates the layout of the values in the tensor in-memory representation.\nThe first entry in "dim" is the outermost dimension used to layout the values, the last entry is the innermost dimension.  This matches the in-memory layout of RowMajor Eigen tensors.\nIf "dim.size()" > 0, "unknown_rank" must be false.',
    ),
  'unknown_rank?': type('boolean').describe(
    'If true, the number of dimensions in the shape is unknown.\nIf true, "dim.size()" must be 0.',
  ),
  '+': 'reject',
}).describe('Dimensions of a tensor.')

export type TensorflowTensorShapeProto = typeof TensorflowTensorShapeProtoSchema.infer

export const TensorflowTensorProtoSchema = scope({
  TensorflowDataTypeSchema: TensorflowDataTypeSchema,
  TensorflowResourceHandleProtoSchema: TensorflowResourceHandleProtoSchema,
  TensorflowTensorShapeProtoSchema: TensorflowTensorShapeProtoSchema,
  TensorflowVariantTensorDataProtoSchema: [
    {
      'metadata?': type('string')
        .and(/^.{1,2097152}/)
        .narrow(
          (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
        )
        .describe('Portions of the object that are not Tensors.'),
      'tensors?': [
        ['TensorflowTensorProtoSchema[]', '&', 'unknown[] <= 2097152'],
        '@',
        'Tensors contained within objects being serialized.',
      ],
      'type_name?': type('string')
        .and(/^.{1,2097152}/)
        .narrow(
          (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
        )
        .describe('Name of the type of objects being serialized.'),
      '+': 'reject',
    },
    '@',
    'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
  ],
  TensorflowTensorProtoSchema: [
    {
      'bool_val?': ['boolean[]', '&', 'unknown[] <= 2097152'],
      'dcomplex_val?': [
        ['number[]', '&', 'unknown[] <= 2097152'],
        '@',
        'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real and imaginary parts of i-th double precision complex.',
      ],
      'double_val?': [['number[]', '&', 'unknown[] <= 2097152'], '@', 'DT_DOUBLE.'],
      'dtype?': 'TensorflowDataTypeSchema',
      'float_val?': type(
        type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
      )
        .and(type('unknown[] <= 2097152'))
        .describe('DT_FLOAT.'),
      'half_val?': [
        [
          ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
          '&',
          'unknown[] <= 2097152',
        ],
        '@',
        "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll have some pointless zero padding for each value here.",
      ],
      'int64_val?': type(
        type(
          type('string')
            .and(/^.{1,2097152}/)
            .narrow(
              (data, ctx) =>
                [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
            ),
        ).array(),
      ).and(type('unknown[] <= 2097152')),
      'int_val?': [
        [
          ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
          '&',
          'unknown[] <= 2097152',
        ],
        '@',
        'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.',
      ],
      'resource_handle_val?': [
        'TensorflowResourceHandleProtoSchema[]',
        '&',
        'unknown[] <= 2097152',
      ],
      'scomplex_val?': type(
        type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
      )
        .and(type('unknown[] <= 2097152'))
        .describe(
          'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real and imaginary parts of i-th single precision complex.',
        ),
      'string_val?': type(
        type(
          type('string')
            .and(/^.{1,2097152}/)
            .narrow(
              (data, ctx) =>
                [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
            ),
        ).array(),
      ).and(type('unknown[] <= 2097152')),
      'tensor_content?': type('string')
        .and(/.* maxLength: 2097152/)
        .describe(
          'Serialized raw tensor content from either Tensor::AsProtoTensorContent or memcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation can be used for all tensor types. The purpose of this representation is to reduce serialization overhead during RPC call by avoiding serialization of many repeated small items.',
        ),
      'tensor_shape?': [
        'TensorflowTensorShapeProtoSchema',
        '@',
        'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
      ],
      'uint32_val?': type(
        type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      ).and(type('unknown[] <= 2097152')),
      'uint64_val?': type(
        type(
          type('string')
            .and(/^.{1,2097152}/)
            .narrow(
              (data, ctx) =>
                [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
            ),
        ).array(),
      ).and(type('unknown[] <= 2097152')),
      'variant_val?': ['TensorflowVariantTensorDataProtoSchema[]', '&', 'unknown[] <= 2097152'],
      'version_number?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Version number.\nIn version 0, if the "repeated xxx" representations contain only one element, that element is repeated to fill the shape.  This makes it easy to represent a constant Tensor with a single value.',
      ],
      '+': 'reject',
    },
    '@',
    'Protocol buffer representing a tensor.',
  ],
}).export().TensorflowTensorProtoSchema

export type TensorflowTensorProto = typeof TensorflowTensorProtoSchema.infer

export const TensorflowVariantTensorDataProtoSchema = scope({
  TensorflowDataTypeSchema: TensorflowDataTypeSchema,
  TensorflowResourceHandleProtoSchema: TensorflowResourceHandleProtoSchema,
  TensorflowTensorShapeProtoSchema: TensorflowTensorShapeProtoSchema,
  TensorflowVariantTensorDataProtoSchema: [
    {
      'metadata?': type('string')
        .and(/^.{1,2097152}/)
        .narrow(
          (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
        )
        .describe('Portions of the object that are not Tensors.'),
      'tensors?': [
        ['TensorflowTensorProtoSchema[]', '&', 'unknown[] <= 2097152'],
        '@',
        'Tensors contained within objects being serialized.',
      ],
      'type_name?': type('string')
        .and(/^.{1,2097152}/)
        .narrow(
          (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
        )
        .describe('Name of the type of objects being serialized.'),
      '+': 'reject',
    },
    '@',
    'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
  ],
  TensorflowTensorProtoSchema: [
    {
      'bool_val?': ['boolean[]', '&', 'unknown[] <= 2097152'],
      'dcomplex_val?': [
        ['number[]', '&', 'unknown[] <= 2097152'],
        '@',
        'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real and imaginary parts of i-th double precision complex.',
      ],
      'double_val?': [['number[]', '&', 'unknown[] <= 2097152'], '@', 'DT_DOUBLE.'],
      'dtype?': 'TensorflowDataTypeSchema',
      'float_val?': type(
        type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
      )
        .and(type('unknown[] <= 2097152'))
        .describe('DT_FLOAT.'),
      'half_val?': [
        [
          ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
          '&',
          'unknown[] <= 2097152',
        ],
        '@',
        "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll have some pointless zero padding for each value here.",
      ],
      'int64_val?': type(
        type(
          type('string')
            .and(/^.{1,2097152}/)
            .narrow(
              (data, ctx) =>
                [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
            ),
        ).array(),
      ).and(type('unknown[] <= 2097152')),
      'int_val?': [
        [
          ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
          '&',
          'unknown[] <= 2097152',
        ],
        '@',
        'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.',
      ],
      'resource_handle_val?': [
        'TensorflowResourceHandleProtoSchema[]',
        '&',
        'unknown[] <= 2097152',
      ],
      'scomplex_val?': type(
        type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
      )
        .and(type('unknown[] <= 2097152'))
        .describe(
          'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real and imaginary parts of i-th single precision complex.',
        ),
      'string_val?': type(
        type(
          type('string')
            .and(/^.{1,2097152}/)
            .narrow(
              (data, ctx) =>
                [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
            ),
        ).array(),
      ).and(type('unknown[] <= 2097152')),
      'tensor_content?': type('string')
        .and(/.* maxLength: 2097152/)
        .describe(
          'Serialized raw tensor content from either Tensor::AsProtoTensorContent or memcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation can be used for all tensor types. The purpose of this representation is to reduce serialization overhead during RPC call by avoiding serialization of many repeated small items.',
        ),
      'tensor_shape?': [
        'TensorflowTensorShapeProtoSchema',
        '@',
        'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
      ],
      'uint32_val?': type(
        type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      ).and(type('unknown[] <= 2097152')),
      'uint64_val?': type(
        type(
          type('string')
            .and(/^.{1,2097152}/)
            .narrow(
              (data, ctx) =>
                [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
            ),
        ).array(),
      ).and(type('unknown[] <= 2097152')),
      'variant_val?': ['TensorflowVariantTensorDataProtoSchema[]', '&', 'unknown[] <= 2097152'],
      'version_number?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Version number.\nIn version 0, if the "repeated xxx" representations contain only one element, that element is repeated to fill the shape.  This makes it easy to represent a constant Tensor with a single value.',
      ],
      '+': 'reject',
    },
    '@',
    'Protocol buffer representing a tensor.',
  ],
}).export().TensorflowVariantTensorDataProtoSchema

export type TensorflowVariantTensorDataProto = typeof TensorflowVariantTensorDataProtoSchema.infer

export const DefaultDataSchema = type({
  'names?': type(
    type(
      type('string')
        .and(/^.{1,2097152}/)
        .narrow(
          (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
        ),
    ).array(),
  ).and(type('unknown[] <= 2097152')),
  'ndarray?': type(type(AnyValueSchema).array()).and(type('unknown[] <= 2097152')),
  'tensor?': TensorSchema,
  'tftensor?': TensorflowTensorProtoSchema,
  '+': 'reject',
})

export type DefaultData = typeof DefaultDataSchema.infer

export const MetricTypeSchema = type("'COUNTER' | 'GAUGE' | 'TIMER'")

export type MetricType = typeof MetricTypeSchema.infer

export const MetricSchema = type({
  'key?': type('string')
    .and(/^.{1,2097152}/)
    .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters')),
  'type?': MetricTypeSchema,
  'value?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
})

export type Metric = typeof MetricSchema.infer

export const MetaSchema = type({
  'metrics?': type(type(MetricSchema).array()).and(type('unknown[] <= 2097152')),
  'puid?': type('string')
    .and(/^.{1,2097152}/)
    .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters')),
  'requestPath?': type({
    '[string]': type('string')
      .and(/^.{1,2097152}/)
      .narrow(
        (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
      ),
  }),
  'routing?': type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
  'tags?': type({ '[string]': AnyValueSchema }),
  '+': 'reject',
})

export type Meta = typeof MetaSchema.infer

export const StatusStatusFlagSchema = type("'SUCCESS' | 'FAILURE'")

export type StatusStatusFlag = typeof StatusStatusFlagSchema.infer

export const StatusSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'info?': type('string')
    .and(/^.{1,2097152}/)
    .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters')),
  'reason?': type('string')
    .and(/^.{1,2097152}/)
    .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters')),
  'status?': StatusStatusFlagSchema,
  '+': 'reject',
})

export type Status = typeof StatusSchema.infer

export const SeldonMessageSchema = type({
  'binData?': type('string')
    .and(/^.{1,2097152}/)
    .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters')),
  'data?': DefaultDataSchema,
  'meta?': MetaSchema,
  'status?': StatusSchema,
  'strData?': type('string')
    .and(/^.{1,2097152}/)
    .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters')),
  '+': 'reject',
})

export type SeldonMessage = typeof SeldonMessageSchema.infer

export const FeedbackSchema = type({
  'request?': SeldonMessageSchema,
  'response?': SeldonMessageSchema,
  'reward?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'truth?': SeldonMessageSchema,
  '+': 'reject',
})

export type Feedback = typeof FeedbackSchema.infer

export const SeldonMessageListSchema = type({
  'seldonMessages?': type(type(SeldonMessageSchema).array()).and(type('unknown[] <= 2097152')),
  '+': 'reject',
})

export type SeldonMessageList = typeof SeldonMessageListSchema.infer

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }

export const postSeldonNamespaceDeploymentApiV10FeedbackHandler = defineHandler({
  param: {
    '~standard': type({
      namespace: type('string')
        .and(/^.{1,2097152}/)
        .narrow(
          (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
        ),
      deployment: type('string')
        .and(/^.{1,2097152}/)
        .narrow(
          (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
        ),
    })['~standard'],
  },
  json: { '~standard': FeedbackSchema['~standard'] },
  response: { '~standard': SeldonMessageSchema['~standard'] },
})

export const postSeldonNamespaceDeploymentApiV10PredictionsHandler = defineHandler({
  param: {
    '~standard': type({
      namespace: type('string')
        .and(/^.{1,2097152}/)
        .narrow(
          (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
        ),
      deployment: type('string')
        .and(/^.{1,2097152}/)
        .narrow(
          (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
        ),
    })['~standard'],
  },
  json: { '~standard': SeldonMessageSchema['~standard'] },
  response: { '~standard': SeldonMessageSchema['~standard'] },
})
