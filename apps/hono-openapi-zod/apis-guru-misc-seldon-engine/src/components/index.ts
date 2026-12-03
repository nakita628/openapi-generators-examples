import * as z from 'zod'

export const AnyValueSchema = z
  .any()
  .meta({ description: 'Can be anything: string, number, array, object, etc.' })
  .meta({ ref: 'AnyValue' })

export type AnyValue = z.infer<typeof AnyValueSchema>

export const TensorSchema = z
  .strictObject({
    shape: z.array(z.int32()).max(2097152).exactOptional(),
    values: z.array(z.number()).max(2097152).exactOptional(),
  })
  .meta({ ref: 'Tensor' })

export type Tensor = z.infer<typeof TensorSchema>

export const TensorflowDataTypeSchema = z
  .enum([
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
  .default('DT_INVALID')
  .meta({
    description:
      '- DT_INVALID: Not a legal value for DataType.  Used to indicate a DataType field has not been set. - DT_FLOAT: Data types that all computation devices are expected to be capable to support. - DT_FLOAT_REF: Do not use!  These are only for parameters.  Every enum above should have a corresponding value below (verified by types_test).',
  })
  .meta({ ref: 'TensorflowDataType' })

export type TensorflowDataType = z.infer<typeof TensorflowDataTypeSchema>

export const TensorflowResourceHandleProtoSchema = z
  .strictObject({
    container: z
      .string()
      .regex(/^.{1,2097152}/)
      .max(2097152)
      .meta({ description: 'Container in which this resource is placed.' })
      .exactOptional(),
    device: z
      .string()
      .regex(/^.{1,2097152}/)
      .max(2097152)
      .meta({ description: 'Unique name for the device containing the resource.' })
      .exactOptional(),
    hash_code: z
      .string()
      .regex(/^.{1,2097152}/)
      .max(2097152)
      .meta({
        description:
          'Hash code for the type of the resource. Is only valid in the same device and in the same execution.',
      })
      .exactOptional(),
    maybe_type_name: z
      .string()
      .regex(/^.{1,2097152}/)
      .max(2097152)
      .meta({
        description:
          'For debug-only, the name of the type pointed to by this handle, if available.',
      })
      .exactOptional(),
    name: z
      .string()
      .regex(/^.{1,2097152}/)
      .max(2097152)
      .meta({ description: 'Unique name of this resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Protocol buffer representing a handle to a tensorflow resource. Handles are not valid across executions, but can be serialized back and forth from within a single run.',
  })
  .meta({ ref: 'TensorflowResourceHandleProto' })

export type TensorflowResourceHandleProto = z.infer<typeof TensorflowResourceHandleProtoSchema>

export const TensorShapeProtoDimSchema = z
  .strictObject({
    name: z
      .string()
      .regex(/^.{1,2097152}/)
      .max(2097152)
      .meta({ description: 'Optional name of the tensor dimension.' })
      .exactOptional(),
    size: z
      .string()
      .regex(/^.{1,2097152}/)
      .max(2097152)
      .meta({
        description:
          'Size of the tensor in that dimension. This value must be >= -1, but values of -1 are reserved for "unknown" shapes (values of -1 mean "unknown" dimension).  Certain wrappers that work with TensorShapeProto may fail at runtime when deserializing a TensorShapeProto containing a dim value of -1.',
      })
      .exactOptional(),
  })
  .meta({ description: 'One dimension of the tensor.' })
  .meta({ ref: 'TensorShapeProtoDim' })

export type TensorShapeProtoDim = z.infer<typeof TensorShapeProtoDimSchema>

export const TensorflowTensorShapeProtoSchema = z
  .strictObject({
    dim: z
      .array(TensorShapeProtoDimSchema)
      .max(2097152)
      .meta({
        description:
          'Dimensions of the tensor, such as {"input", 30}, {"output", 40} for a 30 x 40 2D tensor.  If an entry has size -1, this corresponds to a dimension of unknown size. The names are optional.\nThe order of entries in "dim" matters: It indicates the layout of the values in the tensor in-memory representation.\nThe first entry in "dim" is the outermost dimension used to layout the values, the last entry is the innermost dimension.  This matches the in-memory layout of RowMajor Eigen tensors.\nIf "dim.size()" > 0, "unknown_rank" must be false.',
      })
      .exactOptional(),
    unknown_rank: z
      .boolean()
      .meta({
        description:
          'If true, the number of dimensions in the shape is unknown.\nIf true, "dim.size()" must be 0.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Dimensions of a tensor.' })
  .meta({ ref: 'TensorflowTensorShapeProto' })

export type TensorflowTensorShapeProto = z.infer<typeof TensorflowTensorShapeProtoSchema>

type TensorflowTensorProtoType = {
  bool_val?: boolean[]
  dcomplex_val?: number[]
  double_val?: number[]
  dtype?: z.infer<typeof TensorflowDataTypeSchema>
  float_val?: number[]
  half_val?: number[]
  int64_val?: string[]
  int_val?: number[]
  resource_handle_val?: z.infer<typeof TensorflowResourceHandleProtoSchema>[]
  scomplex_val?: number[]
  string_val?: string[]
  tensor_content?: string
  tensor_shape?: z.infer<typeof TensorflowTensorShapeProtoSchema>
  uint32_val?: number[]
  uint64_val?: string[]
  variant_val?: z.infer<typeof TensorflowVariantTensorDataProtoSchema>[]
  version_number?: number
}

export const TensorflowTensorProtoSchema: z.ZodType<TensorflowTensorProtoType> = z
  .strictObject({
    bool_val: z.array(z.boolean()).max(2097152).exactOptional(),
    dcomplex_val: z
      .array(z.number())
      .max(2097152)
      .meta({
        description:
          'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real and imaginary parts of i-th double precision complex.',
      })
      .exactOptional(),
    double_val: z
      .array(z.number())
      .max(2097152)
      .meta({ description: 'DT_DOUBLE.' })
      .exactOptional(),
    dtype: TensorflowDataTypeSchema.exactOptional(),
    float_val: z.array(z.float32()).max(2097152).meta({ description: 'DT_FLOAT.' }).exactOptional(),
    half_val: z
      .array(z.int32())
      .max(2097152)
      .meta({
        description:
          "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll have some pointless zero padding for each value here.",
      })
      .exactOptional(),
    int64_val: z
      .array(
        z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152),
      )
      .max(2097152)
      .exactOptional(),
    int_val: z
      .array(z.int32())
      .max(2097152)
      .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
      .exactOptional(),
    resource_handle_val: z.array(TensorflowResourceHandleProtoSchema).max(2097152).exactOptional(),
    scomplex_val: z
      .array(z.float32())
      .max(2097152)
      .meta({
        description:
          'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real and imaginary parts of i-th single precision complex.',
      })
      .exactOptional(),
    string_val: z
      .array(
        z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152),
      )
      .max(2097152)
      .exactOptional(),
    tensor_content: z
      .string()
      .regex(/.* maxLength: 2097152/)
      .meta({
        description:
          'Serialized raw tensor content from either Tensor::AsProtoTensorContent or memcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation can be used for all tensor types. The purpose of this representation is to reduce serialization overhead during RPC call by avoiding serialization of many repeated small items.',
      })
      .exactOptional(),
    tensor_shape: TensorflowTensorShapeProtoSchema.meta({
      description: 'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
    }).exactOptional(),
    uint32_val: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .max(2097152)
      .exactOptional(),
    uint64_val: z
      .array(
        z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152),
      )
      .max(2097152)
      .exactOptional(),
    variant_val: z
      .array(z.lazy(() => TensorflowVariantTensorDataProtoSchema))
      .max(2097152)
      .exactOptional(),
    version_number: z
      .int32()
      .meta({
        description:
          'Version number.\nIn version 0, if the "repeated xxx" representations contain only one element, that element is repeated to fill the shape.  This makes it easy to represent a constant Tensor with a single value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Protocol buffer representing a tensor.' })
  .meta({ ref: 'TensorflowTensorProto' })

export type TensorflowTensorProto = z.infer<typeof TensorflowTensorProtoSchema>

type TensorflowVariantTensorDataProtoType = {
  metadata?: string
  tensors?: z.infer<typeof TensorflowTensorProtoSchema>[]
  type_name?: string
}

export const TensorflowVariantTensorDataProtoSchema: z.ZodType<TensorflowVariantTensorDataProtoType> =
  z
    .strictObject({
      metadata: z
        .string()
        .regex(/^.{1,2097152}/)
        .max(2097152)
        .meta({ description: 'Portions of the object that are not Tensors.' })
        .exactOptional(),
      tensors: z
        .array(z.lazy(() => TensorflowTensorProtoSchema))
        .max(2097152)
        .meta({ description: 'Tensors contained within objects being serialized.' })
        .exactOptional(),
      type_name: z
        .string()
        .regex(/^.{1,2097152}/)
        .max(2097152)
        .meta({ description: 'Name of the type of objects being serialized.' })
        .exactOptional(),
    })
    .meta({
      description: 'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
    })
    .meta({ ref: 'TensorflowVariantTensorDataProto' })

export type TensorflowVariantTensorDataProto = z.infer<
  typeof TensorflowVariantTensorDataProtoSchema
>

export const DefaultDataSchema = z
  .strictObject({
    names: z
      .array(
        z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152),
      )
      .max(2097152)
      .exactOptional(),
    ndarray: z.array(AnyValueSchema).max(2097152).exactOptional(),
    tensor: TensorSchema.exactOptional(),
    tftensor: TensorflowTensorProtoSchema.exactOptional(),
  })
  .meta({ ref: 'DefaultData' })

export type DefaultData = z.infer<typeof DefaultDataSchema>

export const MetricTypeSchema = z
  .enum(['COUNTER', 'GAUGE', 'TIMER'])
  .default('COUNTER')
  .meta({ ref: 'MetricType' })

export type MetricType = z.infer<typeof MetricTypeSchema>

export const MetricSchema = z
  .strictObject({
    key: z
      .string()
      .regex(/^.{1,2097152}/)
      .max(2097152)
      .exactOptional(),
    type: MetricTypeSchema.exactOptional(),
    value: z.float32().exactOptional(),
  })
  .meta({ ref: 'Metric' })

export type Metric = z.infer<typeof MetricSchema>

export const MetaSchema = z
  .strictObject({
    metrics: z.array(MetricSchema).max(2097152).exactOptional(),
    puid: z
      .string()
      .regex(/^.{1,2097152}/)
      .max(2097152)
      .exactOptional(),
    requestPath: z
      .record(
        z.string(),
        z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152),
      )
      .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
      .exactOptional(),
    routing: z
      .record(z.string(), z.int32())
      .meta({ examples: [{ router1: 1 }] })
      .exactOptional(),
    tags: z
      .record(z.string(), AnyValueSchema)
      .meta({ examples: [{ mytag: 'myvalue' }] })
      .exactOptional(),
  })
  .meta({ ref: 'Meta' })

export type Meta = z.infer<typeof MetaSchema>

export const StatusStatusFlagSchema = z
  .enum(['SUCCESS', 'FAILURE'])
  .default('SUCCESS')
  .meta({ ref: 'StatusStatusFlag' })

export type StatusStatusFlag = z.infer<typeof StatusStatusFlagSchema>

export const StatusSchema = z
  .strictObject({
    code: z.int32().exactOptional(),
    info: z
      .string()
      .regex(/^.{1,2097152}/)
      .max(2097152)
      .exactOptional(),
    reason: z
      .string()
      .regex(/^.{1,2097152}/)
      .max(2097152)
      .exactOptional(),
    status: StatusStatusFlagSchema.exactOptional(),
  })
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const SeldonMessageSchema = z
  .strictObject({
    binData: z
      .string()
      .regex(/^.{1,2097152}/)
      .max(2097152)
      .exactOptional(),
    data: DefaultDataSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    status: StatusSchema.exactOptional(),
    strData: z
      .string()
      .regex(/^.{1,2097152}/)
      .max(2097152)
      .exactOptional(),
  })
  .meta({ ref: 'SeldonMessage' })

export type SeldonMessage = z.infer<typeof SeldonMessageSchema>

export const FeedbackSchema = z
  .strictObject({
    request: SeldonMessageSchema.exactOptional(),
    response: SeldonMessageSchema.exactOptional(),
    reward: z.float32().exactOptional(),
    truth: SeldonMessageSchema.exactOptional(),
  })
  .meta({ ref: 'Feedback' })

export type Feedback = z.infer<typeof FeedbackSchema>

export const SeldonMessageListSchema = z
  .strictObject({ seldonMessages: z.array(SeldonMessageSchema).max(2097152).exactOptional() })
  .meta({ ref: 'SeldonMessageList' })

export type SeldonMessageList = z.infer<typeof SeldonMessageListSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
