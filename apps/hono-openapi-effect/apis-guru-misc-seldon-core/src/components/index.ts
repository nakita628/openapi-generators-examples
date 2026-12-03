import { Effect, Schema, SchemaTransformation } from 'effect'

export const AnyValueSchema = Schema.Unknown.annotate({
  description: 'Can be anything: string, number, array, object, etc.',
}).annotate({ identifier: 'AnyValue' })

export type AnyValue = Schema.Schema.Type<typeof AnyValueSchema>

export const TensorSchema = Schema.Struct({
  shape: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  values: Schema.optionalKey(Schema.Array(Schema.Number)),
}).annotate({ identifier: 'Tensor' })

export type Tensor = Schema.Schema.Type<typeof TensorSchema>

export const TensorflowDataTypeSchema = Schema.Literals([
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
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('DT_INVALID')))
  .annotate({
    description:
      '- DT_INVALID: Not a legal value for DataType.  Used to indicate a DataType field\nhas not been set.\n - DT_FLOAT: Data types that all computation devices are expected to be\ncapable to support.\n - DT_FLOAT_REF: Do not use!  These are only for parameters.  Every enum above\nshould have a corresponding value below (verified by types_test).',
  })
  .annotate({ identifier: 'TensorflowDataType' })

export type TensorflowDataType = Schema.Schema.Type<typeof TensorflowDataTypeSchema>

export const TensorflowResourceHandleProtoSchema = Schema.Struct({
  container: Schema.optionalKey(
    Schema.String.annotate({ description: 'Container in which this resource is placed.' }),
  ),
  device: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique name for the device containing the resource.' }),
  ),
  hash_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Hash code for the type of the resource. Is only valid in the same device\nand in the same execution.',
    }),
  ),
  maybe_type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'For debug-only, the name of the type pointed to by this handle, if\navailable.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique name of this resource.' }),
  ),
})
  .annotate({
    description:
      'Protocol buffer representing a handle to a tensorflow resource. Handles are\nnot valid across executions, but can be serialized back and forth from within\na single run.',
  })
  .annotate({ identifier: 'TensorflowResourceHandleProto' })

export type TensorflowResourceHandleProto = Schema.Schema.Type<
  typeof TensorflowResourceHandleProtoSchema
>

export const TensorShapeProtoDimSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional name of the tensor dimension.' }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Size of the tensor in that dimension.\nThis value must be >= -1, but values of -1 are reserved for "unknown"\nshapes (values of -1 mean "unknown" dimension).  Certain wrappers\nthat work with TensorShapeProto may fail at runtime when deserializing\na TensorShapeProto containing a dim value of -1.',
    }),
  ),
})
  .annotate({ description: 'One dimension of the tensor.' })
  .annotate({ identifier: 'TensorShapeProtoDim' })

export type TensorShapeProtoDim = Schema.Schema.Type<typeof TensorShapeProtoDimSchema>

export const TensorflowTensorShapeProtoSchema = Schema.Struct({
  dim: Schema.optionalKey(
    Schema.Array(TensorShapeProtoDimSchema).annotate({
      description:
        'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
    }),
  ),
  unknown_rank: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
    }),
  ),
})
  .annotate({ description: 'Dimensions of a tensor.' })
  .annotate({ identifier: 'TensorflowTensorShapeProto' })

export type TensorflowTensorShapeProto = Schema.Schema.Type<typeof TensorflowTensorShapeProtoSchema>

type TensorflowTensorProtoType = {
  bool_val?: readonly boolean[]
  dcomplex_val?: readonly number[]
  double_val?: readonly number[]
  dtype?: Schema.Schema.Type<typeof TensorflowDataTypeSchema>
  float_val?: readonly number[]
  half_val?: readonly number[]
  int64_val?: readonly string[]
  int_val?: readonly number[]
  resource_handle_val?: readonly Schema.Schema.Type<typeof TensorflowResourceHandleProtoSchema>[]
  scomplex_val?: readonly number[]
  string_val?: readonly string[]
  tensor_content?: string
  tensor_shape?: Schema.Schema.Type<typeof TensorflowTensorShapeProtoSchema>
  uint32_val?: readonly number[]
  uint64_val?: readonly string[]
  variant_val?: readonly Schema.Schema.Type<typeof TensorflowVariantTensorDataProtoSchema>[]
  version_number?: number
}

export const TensorflowTensorProtoSchema: Schema.Codec<TensorflowTensorProtoType, unknown> =
  Schema.Struct({
    bool_val: Schema.optionalKey(Schema.Array(Schema.Boolean)),
    dcomplex_val: Schema.optionalKey(
      Schema.Array(Schema.Number).annotate({
        description:
          'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
      }),
    ),
    double_val: Schema.optionalKey(
      Schema.Array(Schema.Number).annotate({ description: 'DT_DOUBLE.' }),
    ),
    dtype: Schema.optionalKey(TensorflowDataTypeSchema),
    float_val: Schema.optionalKey(
      Schema.Array(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({ description: 'DT_FLOAT.' }),
    ),
    half_val: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
      }),
    ),
    int64_val: Schema.optionalKey(Schema.Array(Schema.String)),
    int_val: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.',
      }),
    ),
    resource_handle_val: Schema.optionalKey(Schema.Array(TensorflowResourceHandleProtoSchema)),
    scomplex_val: Schema.optionalKey(
      Schema.Array(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({
        description:
          'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
      }),
    ),
    string_val: Schema.optionalKey(Schema.Array(Schema.String)),
    tensor_content: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
      }),
    ),
    tensor_shape: Schema.optionalKey(
      TensorflowTensorShapeProtoSchema.annotate({
        description: 'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
      }),
    ),
    uint32_val: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    uint64_val: Schema.optionalKey(Schema.Array(Schema.String)),
    variant_val: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => TensorflowVariantTensorDataProtoSchema)),
    ),
    version_number: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
      }),
    ),
  })
    .annotate({ description: 'Protocol buffer representing a tensor.' })
    .annotate({ identifier: 'TensorflowTensorProto' })

export type TensorflowTensorProto = Schema.Schema.Type<typeof TensorflowTensorProtoSchema>

type TensorflowVariantTensorDataProtoType = {
  metadata?: string
  tensors?: readonly Schema.Schema.Type<typeof TensorflowTensorProtoSchema>[]
  type_name?: string
}

export const TensorflowVariantTensorDataProtoSchema: Schema.Codec<
  TensorflowVariantTensorDataProtoType,
  unknown
> = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.String.annotate({ description: 'Portions of the object that are not Tensors.' }),
  ),
  tensors: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => TensorflowTensorProtoSchema)).annotate({
      description: 'Tensors contained within objects being serialized.',
    }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the type of objects being serialized.' }),
  ),
})
  .annotate({
    description: 'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
  })
  .annotate({ identifier: 'TensorflowVariantTensorDataProto' })

export type TensorflowVariantTensorDataProto = Schema.Schema.Type<
  typeof TensorflowVariantTensorDataProtoSchema
>

export const DefaultDataSchema = Schema.Struct({
  names: Schema.optionalKey(Schema.Array(Schema.String)),
  ndarry: Schema.optionalKey(Schema.Array(AnyValueSchema)),
  tensor: Schema.optionalKey(TensorSchema),
  tftensor: Schema.optionalKey(TensorflowTensorProtoSchema),
}).annotate({ identifier: 'DefaultData' })

export type DefaultData = Schema.Schema.Type<typeof DefaultDataSchema>

export const MetricTypeSchema = Schema.Literals(['COUNTER', 'GAUGE', 'TIMER'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('COUNTER')))
  .annotate({ identifier: 'MetricType' })

export type MetricType = Schema.Schema.Type<typeof MetricTypeSchema>

export const MetricSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(MetricTypeSchema),
  value: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
}).annotate({ identifier: 'Metric' })

export type Metric = Schema.Schema.Type<typeof MetricSchema>

export const MetaSchema = Schema.Struct({
  metrics: Schema.optionalKey(Schema.Array(MetricSchema)),
  puid: Schema.optionalKey(Schema.String),
  requestPath: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      jsonSchemaExamples: [{ classifier: 'seldonio/mock_classifier:1.0' }],
    }),
  ),
  routing: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())).annotate({
      jsonSchemaExamples: [{ router1: 1 }],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Record(Schema.String, AnyValueSchema).annotate({
      jsonSchemaExamples: [{ mytag: 'myvalue' }],
    }),
  ),
}).annotate({ identifier: 'Meta' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const StatusStatusFlagSchema = Schema.Literals(['SUCCESS', 'FAILURE'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('SUCCESS')))
  .annotate({ identifier: 'StatusStatusFlag' })

export type StatusStatusFlag = Schema.Schema.Type<typeof StatusStatusFlagSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  info: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(StatusStatusFlagSchema),
}).annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const SeldonMessageSchema = Schema.Struct({
  binData: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(DefaultDataSchema),
  meta: Schema.optionalKey(MetaSchema),
  status: Schema.optionalKey(StatusSchema),
  strData: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SeldonMessage' })

export type SeldonMessage = Schema.Schema.Type<typeof SeldonMessageSchema>

export const FeedbackSchema = Schema.Struct({
  request: Schema.optionalKey(SeldonMessageSchema),
  response: Schema.optionalKey(SeldonMessageSchema),
  reward: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  truth: Schema.optionalKey(SeldonMessageSchema),
}).annotate({ identifier: 'Feedback' })

export type Feedback = Schema.Schema.Type<typeof FeedbackSchema>

export const SeldonMessageListSchema = Schema.Struct({
  seldonMessages: Schema.optionalKey(Schema.Array(SeldonMessageSchema)),
}).annotate({ identifier: 'SeldonMessageList' })

export type SeldonMessageList = Schema.Schema.Type<typeof SeldonMessageListSchema>
