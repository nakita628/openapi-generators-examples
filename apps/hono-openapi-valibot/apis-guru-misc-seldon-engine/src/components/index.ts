import * as v from 'valibot'

export const AnyValueSchema = v.pipe(
  v.pipe(v.any(), v.description('Can be anything: string, number, array, object, etc.')),
  v.metadata({ ref: 'AnyValue' }),
)

export type AnyValue = v.InferOutput<typeof AnyValueSchema>

export const TensorSchema = v.pipe(
  v.partial(
    v.strictObject({
      shape: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.maxLength(2097152),
      ),
      values: v.pipe(v.array(v.number()), v.maxLength(2097152)),
    }),
  ),
  v.metadata({ ref: 'Tensor' }),
)

export type Tensor = v.InferOutput<typeof TensorSchema>

export const TensorflowDataTypeSchema = v.pipe(
  v.pipe(
    v.optional(
      v.picklist([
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
      ]),
      'DT_INVALID',
    ),
    v.description(
      '- DT_INVALID: Not a legal value for DataType.  Used to indicate a DataType field has not been set. - DT_FLOAT: Data types that all computation devices are expected to be capable to support. - DT_FLOAT_REF: Do not use!  These are only for parameters.  Every enum above should have a corresponding value below (verified by types_test).',
    ),
  ),
  v.metadata({ ref: 'TensorflowDataType' }),
)

export type TensorflowDataType = v.InferOutput<typeof TensorflowDataTypeSchema>

export const TensorflowResourceHandleProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        container: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
          v.description('Container in which this resource is placed.'),
        ),
        device: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
          v.description('Unique name for the device containing the resource.'),
        ),
        hash_code: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
          v.description(
            'Hash code for the type of the resource. Is only valid in the same device and in the same execution.',
          ),
        ),
        maybe_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
          v.description(
            'For debug-only, the name of the type pointed to by this handle, if available.',
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
          v.description('Unique name of this resource.'),
        ),
      }),
    ),
    v.description(
      'Protocol buffer representing a handle to a tensorflow resource. Handles are not valid across executions, but can be serialized back and forth from within a single run.',
    ),
  ),
  v.metadata({ ref: 'TensorflowResourceHandleProto' }),
)

export type TensorflowResourceHandleProto = v.InferOutput<
  typeof TensorflowResourceHandleProtoSchema
>

export const TensorShapeProtoDimSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
          v.description('Optional name of the tensor dimension.'),
        ),
        size: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
          v.description(
            'Size of the tensor in that dimension. This value must be >= -1, but values of -1 are reserved for "unknown" shapes (values of -1 mean "unknown" dimension).  Certain wrappers that work with TensorShapeProto may fail at runtime when deserializing a TensorShapeProto containing a dim value of -1.',
          ),
        ),
      }),
    ),
    v.description('One dimension of the tensor.'),
  ),
  v.metadata({ ref: 'TensorShapeProtoDim' }),
)

export type TensorShapeProtoDim = v.InferOutput<typeof TensorShapeProtoDimSchema>

export const TensorflowTensorShapeProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        dim: v.pipe(
          v.pipe(v.array(TensorShapeProtoDimSchema), v.maxLength(2097152)),
          v.description(
            'Dimensions of the tensor, such as {"input", 30}, {"output", 40} for a 30 x 40 2D tensor.  If an entry has size -1, this corresponds to a dimension of unknown size. The names are optional.\nThe order of entries in "dim" matters: It indicates the layout of the values in the tensor in-memory representation.\nThe first entry in "dim" is the outermost dimension used to layout the values, the last entry is the innermost dimension.  This matches the in-memory layout of RowMajor Eigen tensors.\nIf "dim.size()" > 0, "unknown_rank" must be false.',
          ),
        ),
        unknown_rank: v.pipe(
          v.boolean(),
          v.description(
            'If true, the number of dimensions in the shape is unknown.\nIf true, "dim.size()" must be 0.',
          ),
        ),
      }),
    ),
    v.description('Dimensions of a tensor.'),
  ),
  v.metadata({ ref: 'TensorflowTensorShapeProto' }),
)

export type TensorflowTensorShapeProto = v.InferOutput<typeof TensorflowTensorShapeProtoSchema>

type TensorflowTensorProtoType = {
  bool_val?: boolean[] | undefined
  dcomplex_val?: number[] | undefined
  double_val?: number[] | undefined
  dtype?: v.InferOutput<typeof TensorflowDataTypeSchema> | undefined
  float_val?: number[] | undefined
  half_val?: number[] | undefined
  int64_val?: string[] | undefined
  int_val?: number[] | undefined
  resource_handle_val?: v.InferOutput<typeof TensorflowResourceHandleProtoSchema>[] | undefined
  scomplex_val?: number[] | undefined
  string_val?: string[] | undefined
  tensor_content?: string | undefined
  tensor_shape?: v.InferOutput<typeof TensorflowTensorShapeProtoSchema> | undefined
  uint32_val?: number[] | undefined
  uint64_val?: string[] | undefined
  variant_val?: v.InferOutput<typeof TensorflowVariantTensorDataProtoSchema>[] | undefined
  version_number?: number | undefined
}

export const TensorflowTensorProtoSchema: v.GenericSchema<TensorflowTensorProtoType> = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        bool_val: v.pipe(v.array(v.boolean()), v.maxLength(2097152)),
        dcomplex_val: v.pipe(
          v.pipe(v.array(v.number()), v.maxLength(2097152)),
          v.description(
            'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real and imaginary parts of i-th double precision complex.',
          ),
        ),
        double_val: v.pipe(
          v.pipe(v.array(v.number()), v.maxLength(2097152)),
          v.description('DT_DOUBLE.'),
        ),
        dtype: TensorflowDataTypeSchema,
        float_val: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.maxLength(2097152),
          ),
          v.description('DT_FLOAT.'),
        ),
        half_val: v.pipe(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.maxLength(2097152),
          ),
          v.description(
            "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll have some pointless zero padding for each value here.",
          ),
        ),
        int64_val: v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152))),
          v.maxLength(2097152),
        ),
        int_val: v.pipe(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.maxLength(2097152),
          ),
          v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
        ),
        resource_handle_val: v.pipe(
          v.array(TensorflowResourceHandleProtoSchema),
          v.maxLength(2097152),
        ),
        scomplex_val: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.maxLength(2097152),
          ),
          v.description(
            'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real and imaginary parts of i-th single precision complex.',
          ),
        ),
        string_val: v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152))),
          v.maxLength(2097152),
        ),
        tensor_content: v.pipe(
          v.pipe(v.string(), v.regex(/.* maxLength: 2097152/)),
          v.description(
            'Serialized raw tensor content from either Tensor::AsProtoTensorContent or memcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation can be used for all tensor types. The purpose of this representation is to reduce serialization overhead during RPC call by avoiding serialization of many repeated small items.',
          ),
        ),
        tensor_shape: v.pipe(
          TensorflowTensorShapeProtoSchema,
          v.description('Shape of the tensor.  TODO(touts): sort out the 0-rank issues.'),
        ),
        uint32_val: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.maxLength(2097152),
        ),
        uint64_val: v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152))),
          v.maxLength(2097152),
        ),
        variant_val: v.pipe(
          v.array(v.lazy(() => TensorflowVariantTensorDataProtoSchema)),
          v.maxLength(2097152),
        ),
        version_number: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Version number.\nIn version 0, if the "repeated xxx" representations contain only one element, that element is repeated to fill the shape.  This makes it easy to represent a constant Tensor with a single value.',
          ),
        ),
      }),
    ),
    v.description('Protocol buffer representing a tensor.'),
  ),
  v.metadata({ ref: 'TensorflowTensorProto' }),
)

export type TensorflowTensorProto = v.InferOutput<typeof TensorflowTensorProtoSchema>

type TensorflowVariantTensorDataProtoType = {
  metadata?: string | undefined
  tensors?: v.InferOutput<typeof TensorflowTensorProtoSchema>[] | undefined
  type_name?: string | undefined
}

export const TensorflowVariantTensorDataProtoSchema: v.GenericSchema<TensorflowVariantTensorDataProtoType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.strictObject({
          metadata: v.pipe(
            v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
            v.description('Portions of the object that are not Tensors.'),
          ),
          tensors: v.pipe(
            v.pipe(v.array(v.lazy(() => TensorflowTensorProtoSchema)), v.maxLength(2097152)),
            v.description('Tensors contained within objects being serialized.'),
          ),
          type_name: v.pipe(
            v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
            v.description('Name of the type of objects being serialized.'),
          ),
        }),
      ),
      v.description('Protocol buffer representing the serialization format of DT_VARIANT tensors.'),
    ),
    v.metadata({ ref: 'TensorflowVariantTensorDataProto' }),
  )

export type TensorflowVariantTensorDataProto = v.InferOutput<
  typeof TensorflowVariantTensorDataProtoSchema
>

export const DefaultDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      names: v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152))),
        v.maxLength(2097152),
      ),
      ndarray: v.pipe(v.array(AnyValueSchema), v.maxLength(2097152)),
      tensor: TensorSchema,
      tftensor: TensorflowTensorProtoSchema,
    }),
  ),
  v.metadata({ ref: 'DefaultData' }),
)

export type DefaultData = v.InferOutput<typeof DefaultDataSchema>

export const MetricTypeSchema = v.pipe(
  v.optional(v.picklist(['COUNTER', 'GAUGE', 'TIMER']), 'COUNTER'),
  v.metadata({ ref: 'MetricType' }),
)

export type MetricType = v.InferOutput<typeof MetricTypeSchema>

export const MetricSchema = v.pipe(
  v.partial(
    v.strictObject({
      key: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
      type: MetricTypeSchema,
      value: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  v.metadata({ ref: 'Metric' }),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const MetaSchema = v.pipe(
  v.partial(
    v.strictObject({
      metrics: v.pipe(v.array(MetricSchema), v.maxLength(2097152)),
      puid: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
      requestPath: v.pipe(
        v.record(
          v.string(),
          v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
        ),
        v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
      ),
      routing: v.pipe(
        v.record(
          v.string(),
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.metadata({ examples: [{ router1: 1 }] }),
      ),
      tags: v.pipe(
        v.record(v.string(), AnyValueSchema),
        v.metadata({ examples: [{ mytag: 'myvalue' }] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const StatusStatusFlagSchema = v.pipe(
  v.optional(v.picklist(['SUCCESS', 'FAILURE']), 'SUCCESS'),
  v.metadata({ ref: 'StatusStatusFlag' }),
)

export type StatusStatusFlag = v.InferOutput<typeof StatusStatusFlagSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      info: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
      reason: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
      status: StatusStatusFlagSchema,
    }),
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const SeldonMessageSchema = v.pipe(
  v.partial(
    v.strictObject({
      binData: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
      data: DefaultDataSchema,
      meta: MetaSchema,
      status: StatusSchema,
      strData: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
    }),
  ),
  v.metadata({ ref: 'SeldonMessage' }),
)

export type SeldonMessage = v.InferOutput<typeof SeldonMessageSchema>

export const FeedbackSchema = v.pipe(
  v.partial(
    v.strictObject({
      request: SeldonMessageSchema,
      response: SeldonMessageSchema,
      reward: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      truth: SeldonMessageSchema,
    }),
  ),
  v.metadata({ ref: 'Feedback' }),
)

export type Feedback = v.InferOutput<typeof FeedbackSchema>

export const SeldonMessageListSchema = v.pipe(
  v.partial(
    v.strictObject({ seldonMessages: v.pipe(v.array(SeldonMessageSchema), v.maxLength(2097152)) }),
  ),
  v.metadata({ ref: 'SeldonMessageList' }),
)

export type SeldonMessageList = v.InferOutput<typeof SeldonMessageListSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
