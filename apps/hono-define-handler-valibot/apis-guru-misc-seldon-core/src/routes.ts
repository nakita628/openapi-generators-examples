import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AnyValueSchema = v.pipe(
  v.any(),
  v.description('Can be anything: string, number, array, object, etc.'),
)

export type AnyValue = v.InferOutput<typeof AnyValueSchema>

export const TensorSchema = v.partial(
  v.object({
    shape: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    values: v.array(v.number()),
  }),
)

export type Tensor = v.InferOutput<typeof TensorSchema>

export const TensorflowDataTypeSchema = v.pipe(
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
    '- DT_INVALID: Not a legal value for DataType.  Used to indicate a DataType field\nhas not been set.\n - DT_FLOAT: Data types that all computation devices are expected to be\ncapable to support.\n - DT_FLOAT_REF: Do not use!  These are only for parameters.  Every enum above\nshould have a corresponding value below (verified by types_test).',
  ),
)

export type TensorflowDataType = v.InferOutput<typeof TensorflowDataTypeSchema>

export const TensorflowResourceHandleProtoSchema = v.pipe(
  v.partial(
    v.object({
      container: v.pipe(v.string(), v.description('Container in which this resource is placed.')),
      device: v.pipe(
        v.string(),
        v.description('Unique name for the device containing the resource.'),
      ),
      hash_code: v.pipe(
        v.string(),
        v.description(
          'Hash code for the type of the resource. Is only valid in the same device\nand in the same execution.',
        ),
      ),
      maybe_type_name: v.pipe(
        v.string(),
        v.description(
          'For debug-only, the name of the type pointed to by this handle, if\navailable.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Unique name of this resource.')),
    }),
  ),
  v.description(
    'Protocol buffer representing a handle to a tensorflow resource. Handles are\nnot valid across executions, but can be serialized back and forth from within\na single run.',
  ),
)

export type TensorflowResourceHandleProto = v.InferOutput<
  typeof TensorflowResourceHandleProtoSchema
>

export const TensorShapeProtoDimSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Optional name of the tensor dimension.')),
      size: v.pipe(
        v.string(),
        v.description(
          'Size of the tensor in that dimension.\nThis value must be >= -1, but values of -1 are reserved for "unknown"\nshapes (values of -1 mean "unknown" dimension).  Certain wrappers\nthat work with TensorShapeProto may fail at runtime when deserializing\na TensorShapeProto containing a dim value of -1.',
        ),
      ),
    }),
  ),
  v.description('One dimension of the tensor.'),
)

export type TensorShapeProtoDim = v.InferOutput<typeof TensorShapeProtoDimSchema>

export const TensorflowTensorShapeProtoSchema = v.pipe(
  v.partial(
    v.object({
      dim: v.pipe(
        v.array(TensorShapeProtoDimSchema),
        v.description(
          'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
        ),
      ),
      unknown_rank: v.pipe(
        v.boolean(),
        v.description(
          'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
        ),
      ),
    }),
  ),
  v.description('Dimensions of a tensor.'),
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
  v.partial(
    v.object({
      bool_val: v.array(v.boolean()),
      dcomplex_val: v.pipe(
        v.array(v.number()),
        v.description(
          'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
        ),
      ),
      double_val: v.pipe(v.array(v.number()), v.description('DT_DOUBLE.')),
      dtype: TensorflowDataTypeSchema,
      float_val: v.pipe(
        v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('DT_FLOAT.'),
      ),
      half_val: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
        ),
      ),
      int64_val: v.array(v.string()),
      int_val: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
      ),
      resource_handle_val: v.array(TensorflowResourceHandleProtoSchema),
      scomplex_val: v.pipe(
        v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
        ),
      ),
      string_val: v.array(v.string()),
      tensor_content: v.pipe(
        v.string(),
        v.description(
          'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
        ),
      ),
      tensor_shape: v.pipe(
        TensorflowTensorShapeProtoSchema,
        v.description('Shape of the tensor.  TODO(touts): sort out the 0-rank issues.'),
      ),
      uint32_val: v.array(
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
      uint64_val: v.array(v.string()),
      variant_val: v.array(v.lazy(() => TensorflowVariantTensorDataProtoSchema)),
      version_number: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
        ),
      ),
    }),
  ),
  v.description('Protocol buffer representing a tensor.'),
)

export type TensorflowTensorProto = v.InferOutput<typeof TensorflowTensorProtoSchema>

type TensorflowVariantTensorDataProtoType = {
  metadata?: string | undefined
  tensors?: v.InferOutput<typeof TensorflowTensorProtoSchema>[] | undefined
  type_name?: string | undefined
}

export const TensorflowVariantTensorDataProtoSchema: v.GenericSchema<TensorflowVariantTensorDataProtoType> =
  v.pipe(
    v.partial(
      v.object({
        metadata: v.pipe(v.string(), v.description('Portions of the object that are not Tensors.')),
        tensors: v.pipe(
          v.array(v.lazy(() => TensorflowTensorProtoSchema)),
          v.description('Tensors contained within objects being serialized.'),
        ),
        type_name: v.pipe(
          v.string(),
          v.description('Name of the type of objects being serialized.'),
        ),
      }),
    ),
    v.description('Protocol buffer representing the serialization format of DT_VARIANT tensors.'),
  )

export type TensorflowVariantTensorDataProto = v.InferOutput<
  typeof TensorflowVariantTensorDataProtoSchema
>

export const DefaultDataSchema = v.partial(
  v.object({
    names: v.array(v.string()),
    ndarry: v.array(AnyValueSchema),
    tensor: TensorSchema,
    tftensor: TensorflowTensorProtoSchema,
  }),
)

export type DefaultData = v.InferOutput<typeof DefaultDataSchema>

export const MetricTypeSchema = v.optional(v.picklist(['COUNTER', 'GAUGE', 'TIMER']), 'COUNTER')

export type MetricType = v.InferOutput<typeof MetricTypeSchema>

export const MetricSchema = v.partial(
  v.object({
    key: v.string(),
    type: MetricTypeSchema,
    value: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const MetaSchema = v.partial(
  v.object({
    metrics: v.array(MetricSchema),
    puid: v.string(),
    requestPath: v.pipe(
      v.record(v.string(), v.string()),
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
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const StatusStatusFlagSchema = v.optional(v.picklist(['SUCCESS', 'FAILURE']), 'SUCCESS')

export type StatusStatusFlag = v.InferOutput<typeof StatusStatusFlagSchema>

export const StatusSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    info: v.string(),
    reason: v.string(),
    status: StatusStatusFlagSchema,
  }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const SeldonMessageSchema = v.partial(
  v.object({
    binData: v.string(),
    data: DefaultDataSchema,
    meta: MetaSchema,
    status: StatusSchema,
    strData: v.string(),
  }),
)

export type SeldonMessage = v.InferOutput<typeof SeldonMessageSchema>

export const FeedbackSchema = v.partial(
  v.object({
    request: SeldonMessageSchema,
    response: SeldonMessageSchema,
    reward: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    truth: SeldonMessageSchema,
  }),
)

export type Feedback = v.InferOutput<typeof FeedbackSchema>

export const SeldonMessageListSchema = v.partial(
  v.object({ seldonMessages: v.array(SeldonMessageSchema) }),
)

export type SeldonMessageList = v.InferOutput<typeof SeldonMessageListSchema>

export const getAggregateHandler = defineHandler({
  query: v.object({
    body: v.partial(
      v.object({
        seldonMessages: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                binData: v.string(),
                data: v.partial(
                  v.object({
                    names: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    ndarry: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(AnyValueSchema),
                    ),
                    tensor: v.partial(
                      v.object({
                        shape: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                minimum: -2147483648,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                          ),
                        ),
                        values: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                        ),
                      }),
                    ),
                    tftensor: v.pipe(
                      v.partial(
                        v.object({
                          bool_val: v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            ),
                          ),
                          dcomplex_val: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                              ),
                            ),
                            v.description(
                              'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                            ),
                          ),
                          double_val: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                              ),
                            ),
                            v.description('DT_DOUBLE.'),
                          ),
                          dtype: TensorflowDataTypeSchema,
                          float_val: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({
                                    type: 'number',
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                              ),
                            ),
                            v.description('DT_FLOAT.'),
                          ),
                          half_val: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    minimum: -2147483648,
                                    maximum: 2147483647,
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                              ),
                            ),
                            v.description(
                              "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                            ),
                          ),
                          int64_val: v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          int_val: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    minimum: -2147483648,
                                    maximum: 2147483647,
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                              ),
                            ),
                            v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                          ),
                          resource_handle_val: v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(TensorflowResourceHandleProtoSchema),
                          ),
                          scomplex_val: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({
                                    type: 'number',
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                              ),
                            ),
                            v.description(
                              'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                            ),
                          ),
                          string_val: v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          tensor_content: v.pipe(
                            v.string(),
                            v.description(
                              'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                            ),
                          ),
                          tensor_shape: v.pipe(
                            v.partial(
                              v.object({
                                dim: v.pipe(
                                  v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(TensorShapeProtoDimSchema),
                                  ),
                                  v.description(
                                    'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                                  ),
                                ),
                                unknown_rank: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  v.description(
                                    'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                            ),
                          ),
                          uint32_val: v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                            ),
                          ),
                          uint64_val: v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          variant_val: v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    metadata: v.pipe(
                                      v.string(),
                                      v.description('Portions of the object that are not Tensors.'),
                                    ),
                                    tensors: v.pipe(
                                      v.pipe(
                                        v.unknown(),
                                        v.transform((input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        ),
                                        v.array(TensorflowTensorProtoSchema),
                                      ),
                                      v.description(
                                        'Tensors contained within objects being serialized.',
                                      ),
                                    ),
                                    type_name: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Name of the type of objects being serialized.',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                                ),
                              ),
                            ),
                          ),
                          version_number: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                minimum: -2147483648,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description(
                              'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Protocol buffer representing a tensor.'),
                    ),
                  }),
                ),
                meta: v.partial(
                  v.object({
                    metrics: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.partial(
                          v.object({
                            key: v.string(),
                            type: MetricTypeSchema,
                            value: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({
                                type: 'number',
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                          }),
                        ),
                      ),
                    ),
                    puid: v.string(),
                    requestPath: v.pipe(
                      v.record(v.string(), v.string()),
                      v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
                    ),
                    routing: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                      ),
                      v.metadata({ examples: [{ router1: 1 }] }),
                    ),
                    tags: v.pipe(
                      v.record(v.string(), AnyValueSchema),
                      v.metadata({ examples: [{ mytag: 'myvalue' }] }),
                    ),
                  }),
                ),
                status: v.partial(
                  v.object({
                    code: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    info: v.string(),
                    reason: v.string(),
                    status: StatusStatusFlagSchema,
                  }),
                ),
                strData: v.string(),
              }),
            ),
          ),
        ),
      }),
    ),
  }),
  response: SeldonMessageSchema,
})

export const postAggregateHandler = defineHandler({
  form: v.partial(
    v.object({
      json: v.partial(
        v.object({
          seldonMessages: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  binData: v.string(),
                  data: v.partial(
                    v.object({
                      names: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      ndarry: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(AnyValueSchema),
                      ),
                      tensor: v.partial(
                        v.object({
                          shape: v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                            ),
                          ),
                          values: v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                            ),
                          ),
                        }),
                      ),
                      tftensor: v.pipe(
                        v.partial(
                          v.object({
                            bool_val: v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                              ),
                            ),
                            dcomplex_val: v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                ),
                              ),
                              v.description(
                                'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                              ),
                            ),
                            double_val: v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                ),
                              ),
                              v.description('DT_DOUBLE.'),
                            ),
                            dtype: TensorflowDataTypeSchema,
                            float_val: v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({
                                      type: 'number',
                                      minimum: -3.4028234663852886e38,
                                      maximum: 3.4028234663852886e38,
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                ),
                              ),
                              v.description('DT_FLOAT.'),
                            ),
                            half_val: v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      minimum: -2147483648,
                                      maximum: 2147483647,
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                    v.minValue(-2147483648),
                                    v.maxValue(2147483647),
                                  ),
                                ),
                              ),
                              v.description(
                                "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                              ),
                            ),
                            int64_val: v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.string()),
                            ),
                            int_val: v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      minimum: -2147483648,
                                      maximum: 2147483647,
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                    v.minValue(-2147483648),
                                    v.maxValue(2147483647),
                                  ),
                                ),
                              ),
                              v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                            ),
                            resource_handle_val: v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(TensorflowResourceHandleProtoSchema),
                            ),
                            scomplex_val: v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({
                                      type: 'number',
                                      minimum: -3.4028234663852886e38,
                                      maximum: 3.4028234663852886e38,
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                ),
                              ),
                              v.description(
                                'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                              ),
                            ),
                            string_val: v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.string()),
                            ),
                            tensor_content: v.pipe(
                              v.string(),
                              v.description(
                                'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                              ),
                            ),
                            tensor_shape: v.pipe(
                              v.partial(
                                v.object({
                                  dim: v.pipe(
                                    v.pipe(
                                      v.unknown(),
                                      v.transform((input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      ),
                                      v.array(TensorShapeProtoDimSchema),
                                    ),
                                    v.description(
                                      'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                                    ),
                                  ),
                                  unknown_rank: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    v.description(
                                      'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                              ),
                            ),
                            uint32_val: v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?\d+$/),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                ),
                              ),
                            ),
                            uint64_val: v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.string()),
                            ),
                            variant_val: v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      metadata: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Portions of the object that are not Tensors.',
                                        ),
                                      ),
                                      tensors: v.pipe(
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(TensorflowTensorProtoSchema),
                                        ),
                                        v.description(
                                          'Tensors contained within objects being serialized.',
                                        ),
                                      ),
                                      type_name: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Name of the type of objects being serialized.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                                  ),
                                ),
                              ),
                            ),
                            version_number: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description(
                                'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                              ),
                            ),
                          }),
                        ),
                        v.description('Protocol buffer representing a tensor.'),
                      ),
                    }),
                  ),
                  meta: v.partial(
                    v.object({
                      metrics: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.partial(
                            v.object({
                              key: v.string(),
                              type: MetricTypeSchema,
                              value: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                            }),
                          ),
                        ),
                      ),
                      puid: v.string(),
                      requestPath: v.pipe(
                        v.record(v.string(), v.string()),
                        v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
                      ),
                      routing: v.pipe(
                        v.record(
                          v.string(),
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        ),
                        v.metadata({ examples: [{ router1: 1 }] }),
                      ),
                      tags: v.pipe(
                        v.record(v.string(), AnyValueSchema),
                        v.metadata({ examples: [{ mytag: 'myvalue' }] }),
                      ),
                    }),
                  ),
                  status: v.partial(
                    v.object({
                      code: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      info: v.string(),
                      reason: v.string(),
                      status: StatusStatusFlagSchema,
                    }),
                  ),
                  strData: v.string(),
                }),
              ),
            ),
          ),
        }),
      ),
    }),
  ),
  response: SeldonMessageSchema,
})

export const getPredictHandler = defineHandler({
  query: v.object({
    json: v.partial(
      v.object({
        binData: v.string(),
        data: v.partial(
          v.object({
            names: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            ndarry: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AnyValueSchema),
            ),
            tensor: v.partial(
              v.object({
                shape: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
                values: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                    ),
                  ),
                ),
              }),
            ),
            tftensor: v.pipe(
              v.partial(
                v.object({
                  bool_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                    ),
                  ),
                  dcomplex_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                    v.description(
                      'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                    ),
                  ),
                  double_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                    v.description('DT_DOUBLE.'),
                  ),
                  dtype: TensorflowDataTypeSchema,
                  float_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                      ),
                    ),
                    v.description('DT_FLOAT.'),
                  ),
                  half_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                      ),
                    ),
                    v.description(
                      "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                    ),
                  ),
                  int64_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  int_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                      ),
                    ),
                    v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                  ),
                  resource_handle_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TensorflowResourceHandleProtoSchema),
                  ),
                  scomplex_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                      ),
                    ),
                    v.description(
                      'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                    ),
                  ),
                  string_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  tensor_content: v.pipe(
                    v.string(),
                    v.description(
                      'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                    ),
                  ),
                  tensor_shape: v.pipe(
                    v.partial(
                      v.object({
                        dim: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(TensorShapeProtoDimSchema),
                          ),
                          v.description(
                            'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                          ),
                        ),
                        unknown_rank: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Shape of the tensor.  TODO(touts): sort out the 0-rank issues.'),
                  ),
                  uint32_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                    ),
                  ),
                  uint64_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  variant_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.partial(
                          v.object({
                            metadata: v.pipe(
                              v.string(),
                              v.description('Portions of the object that are not Tensors.'),
                            ),
                            tensors: v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(TensorflowTensorProtoSchema),
                              ),
                              v.description('Tensors contained within objects being serialized.'),
                            ),
                            type_name: v.pipe(
                              v.string(),
                              v.description('Name of the type of objects being serialized.'),
                            ),
                          }),
                        ),
                        v.description(
                          'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                        ),
                      ),
                    ),
                  ),
                  version_number: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(
                      'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                    ),
                  ),
                }),
              ),
              v.description('Protocol buffer representing a tensor.'),
            ),
          }),
        ),
        meta: v.partial(
          v.object({
            metrics: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    key: v.string(),
                    type: MetricTypeSchema,
                    value: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({
                        type: 'number',
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  }),
                ),
              ),
            ),
            puid: v.string(),
            requestPath: v.pipe(
              v.record(v.string(), v.string()),
              v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
            ),
            routing: v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
              v.metadata({ examples: [{ router1: 1 }] }),
            ),
            tags: v.pipe(
              v.record(v.string(), AnyValueSchema),
              v.metadata({ examples: [{ mytag: 'myvalue' }] }),
            ),
          }),
        ),
        status: v.partial(
          v.object({
            code: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            info: v.string(),
            reason: v.string(),
            status: StatusStatusFlagSchema,
          }),
        ),
        strData: v.string(),
      }),
    ),
  }),
  response: SeldonMessageSchema,
})

export const postPredictHandler = defineHandler({
  form: v.partial(
    v.object({
      json: v.partial(
        v.object({
          binData: v.string(),
          data: v.partial(
            v.object({
              names: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              ndarry: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AnyValueSchema),
              ),
              tensor: v.partial(
                v.object({
                  shape: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    ),
                  ),
                  values: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                    ),
                  ),
                }),
              ),
              tftensor: v.pipe(
                v.partial(
                  v.object({
                    bool_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                      ),
                    ),
                    dcomplex_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                      v.description(
                        'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                      ),
                    ),
                    double_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                      v.description('DT_DOUBLE.'),
                    ),
                    dtype: TensorflowDataTypeSchema,
                    float_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({
                              type: 'number',
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                        ),
                      ),
                      v.description('DT_FLOAT.'),
                    ),
                    half_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        ),
                      ),
                      v.description(
                        "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                      ),
                    ),
                    int64_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    int_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        ),
                      ),
                      v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                    ),
                    resource_handle_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(TensorflowResourceHandleProtoSchema),
                    ),
                    scomplex_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({
                              type: 'number',
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                        ),
                      ),
                      v.description(
                        'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                      ),
                    ),
                    string_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    tensor_content: v.pipe(
                      v.string(),
                      v.description(
                        'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                      ),
                    ),
                    tensor_shape: v.pipe(
                      v.partial(
                        v.object({
                          dim: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(TensorShapeProtoDimSchema),
                            ),
                            v.description(
                              'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                            ),
                          ),
                          unknown_rank: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                      ),
                    ),
                    uint32_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                      ),
                    ),
                    uint64_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    variant_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              metadata: v.pipe(
                                v.string(),
                                v.description('Portions of the object that are not Tensors.'),
                              ),
                              tensors: v.pipe(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(TensorflowTensorProtoSchema),
                                ),
                                v.description('Tensors contained within objects being serialized.'),
                              ),
                              type_name: v.pipe(
                                v.string(),
                                v.description('Name of the type of objects being serialized.'),
                              ),
                            }),
                          ),
                          v.description(
                            'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                          ),
                        ),
                      ),
                    ),
                    version_number: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description(
                        'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                      ),
                    ),
                  }),
                ),
                v.description('Protocol buffer representing a tensor.'),
              ),
            }),
          ),
          meta: v.partial(
            v.object({
              metrics: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      key: v.string(),
                      type: MetricTypeSchema,
                      value: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({
                          type: 'number',
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                    }),
                  ),
                ),
              ),
              puid: v.string(),
              requestPath: v.pipe(
                v.record(v.string(), v.string()),
                v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
              ),
              routing: v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                ),
                v.metadata({ examples: [{ router1: 1 }] }),
              ),
              tags: v.pipe(
                v.record(v.string(), AnyValueSchema),
                v.metadata({ examples: [{ mytag: 'myvalue' }] }),
              ),
            }),
          ),
          status: v.partial(
            v.object({
              code: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              info: v.string(),
              reason: v.string(),
              status: StatusStatusFlagSchema,
            }),
          ),
          strData: v.string(),
        }),
      ),
    }),
  ),
  response: SeldonMessageSchema,
})

export const getRouteHandler = defineHandler({
  query: v.object({
    json: v.partial(
      v.object({
        binData: v.string(),
        data: v.partial(
          v.object({
            names: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            ndarry: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AnyValueSchema),
            ),
            tensor: v.partial(
              v.object({
                shape: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
                values: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                    ),
                  ),
                ),
              }),
            ),
            tftensor: v.pipe(
              v.partial(
                v.object({
                  bool_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                    ),
                  ),
                  dcomplex_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                    v.description(
                      'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                    ),
                  ),
                  double_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                    v.description('DT_DOUBLE.'),
                  ),
                  dtype: TensorflowDataTypeSchema,
                  float_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                      ),
                    ),
                    v.description('DT_FLOAT.'),
                  ),
                  half_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                      ),
                    ),
                    v.description(
                      "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                    ),
                  ),
                  int64_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  int_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                      ),
                    ),
                    v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                  ),
                  resource_handle_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TensorflowResourceHandleProtoSchema),
                  ),
                  scomplex_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                      ),
                    ),
                    v.description(
                      'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                    ),
                  ),
                  string_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  tensor_content: v.pipe(
                    v.string(),
                    v.description(
                      'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                    ),
                  ),
                  tensor_shape: v.pipe(
                    v.partial(
                      v.object({
                        dim: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(TensorShapeProtoDimSchema),
                          ),
                          v.description(
                            'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                          ),
                        ),
                        unknown_rank: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Shape of the tensor.  TODO(touts): sort out the 0-rank issues.'),
                  ),
                  uint32_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                    ),
                  ),
                  uint64_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  variant_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.partial(
                          v.object({
                            metadata: v.pipe(
                              v.string(),
                              v.description('Portions of the object that are not Tensors.'),
                            ),
                            tensors: v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(TensorflowTensorProtoSchema),
                              ),
                              v.description('Tensors contained within objects being serialized.'),
                            ),
                            type_name: v.pipe(
                              v.string(),
                              v.description('Name of the type of objects being serialized.'),
                            ),
                          }),
                        ),
                        v.description(
                          'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                        ),
                      ),
                    ),
                  ),
                  version_number: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(
                      'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                    ),
                  ),
                }),
              ),
              v.description('Protocol buffer representing a tensor.'),
            ),
          }),
        ),
        meta: v.partial(
          v.object({
            metrics: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    key: v.string(),
                    type: MetricTypeSchema,
                    value: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({
                        type: 'number',
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  }),
                ),
              ),
            ),
            puid: v.string(),
            requestPath: v.pipe(
              v.record(v.string(), v.string()),
              v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
            ),
            routing: v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
              v.metadata({ examples: [{ router1: 1 }] }),
            ),
            tags: v.pipe(
              v.record(v.string(), AnyValueSchema),
              v.metadata({ examples: [{ mytag: 'myvalue' }] }),
            ),
          }),
        ),
        status: v.partial(
          v.object({
            code: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            info: v.string(),
            reason: v.string(),
            status: StatusStatusFlagSchema,
          }),
        ),
        strData: v.string(),
      }),
    ),
  }),
  response: SeldonMessageSchema,
})

export const postRouteHandler = defineHandler({
  form: v.partial(
    v.object({
      json: v.partial(
        v.object({
          binData: v.string(),
          data: v.partial(
            v.object({
              names: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              ndarry: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AnyValueSchema),
              ),
              tensor: v.partial(
                v.object({
                  shape: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    ),
                  ),
                  values: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                    ),
                  ),
                }),
              ),
              tftensor: v.pipe(
                v.partial(
                  v.object({
                    bool_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                      ),
                    ),
                    dcomplex_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                      v.description(
                        'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                      ),
                    ),
                    double_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                      v.description('DT_DOUBLE.'),
                    ),
                    dtype: TensorflowDataTypeSchema,
                    float_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({
                              type: 'number',
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                        ),
                      ),
                      v.description('DT_FLOAT.'),
                    ),
                    half_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        ),
                      ),
                      v.description(
                        "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                      ),
                    ),
                    int64_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    int_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        ),
                      ),
                      v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                    ),
                    resource_handle_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(TensorflowResourceHandleProtoSchema),
                    ),
                    scomplex_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({
                              type: 'number',
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                        ),
                      ),
                      v.description(
                        'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                      ),
                    ),
                    string_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    tensor_content: v.pipe(
                      v.string(),
                      v.description(
                        'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                      ),
                    ),
                    tensor_shape: v.pipe(
                      v.partial(
                        v.object({
                          dim: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(TensorShapeProtoDimSchema),
                            ),
                            v.description(
                              'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                            ),
                          ),
                          unknown_rank: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                      ),
                    ),
                    uint32_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                      ),
                    ),
                    uint64_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    variant_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              metadata: v.pipe(
                                v.string(),
                                v.description('Portions of the object that are not Tensors.'),
                              ),
                              tensors: v.pipe(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(TensorflowTensorProtoSchema),
                                ),
                                v.description('Tensors contained within objects being serialized.'),
                              ),
                              type_name: v.pipe(
                                v.string(),
                                v.description('Name of the type of objects being serialized.'),
                              ),
                            }),
                          ),
                          v.description(
                            'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                          ),
                        ),
                      ),
                    ),
                    version_number: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description(
                        'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                      ),
                    ),
                  }),
                ),
                v.description('Protocol buffer representing a tensor.'),
              ),
            }),
          ),
          meta: v.partial(
            v.object({
              metrics: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      key: v.string(),
                      type: MetricTypeSchema,
                      value: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({
                          type: 'number',
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                    }),
                  ),
                ),
              ),
              puid: v.string(),
              requestPath: v.pipe(
                v.record(v.string(), v.string()),
                v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
              ),
              routing: v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                ),
                v.metadata({ examples: [{ router1: 1 }] }),
              ),
              tags: v.pipe(
                v.record(v.string(), AnyValueSchema),
                v.metadata({ examples: [{ mytag: 'myvalue' }] }),
              ),
            }),
          ),
          status: v.partial(
            v.object({
              code: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              info: v.string(),
              reason: v.string(),
              status: StatusStatusFlagSchema,
            }),
          ),
          strData: v.string(),
        }),
      ),
    }),
  ),
  response: SeldonMessageSchema,
})

export const getSendFeedbackHandler = defineHandler({
  query: v.object({
    json: v.partial(
      v.object({
        request: v.partial(
          v.object({
            binData: v.string(),
            data: v.partial(
              v.object({
                names: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                ndarry: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AnyValueSchema),
                ),
                tensor: v.partial(
                  v.object({
                    shape: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                      ),
                    ),
                    values: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                  }),
                ),
                tftensor: v.pipe(
                  v.partial(
                    v.object({
                      bool_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                        ),
                      ),
                      dcomplex_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                        ),
                        v.description(
                          'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                        ),
                      ),
                      double_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                        ),
                        v.description('DT_DOUBLE.'),
                      ),
                      dtype: TensorflowDataTypeSchema,
                      float_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({
                                type: 'number',
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                          ),
                        ),
                        v.description('DT_FLOAT.'),
                      ),
                      half_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                minimum: -2147483648,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                          ),
                        ),
                        v.description(
                          "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                        ),
                      ),
                      int64_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      int_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                minimum: -2147483648,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                          ),
                        ),
                        v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                      ),
                      resource_handle_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(TensorflowResourceHandleProtoSchema),
                      ),
                      scomplex_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({
                                type: 'number',
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                          ),
                        ),
                        v.description(
                          'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                        ),
                      ),
                      string_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      tensor_content: v.pipe(
                        v.string(),
                        v.description(
                          'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                        ),
                      ),
                      tensor_shape: v.pipe(
                        v.partial(
                          v.object({
                            dim: v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(TensorShapeProtoDimSchema),
                              ),
                              v.description(
                                'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                              ),
                            ),
                            unknown_rank: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.description(
                                'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                        ),
                      ),
                      uint32_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      uint64_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      variant_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                metadata: v.pipe(
                                  v.string(),
                                  v.description('Portions of the object that are not Tensors.'),
                                ),
                                tensors: v.pipe(
                                  v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(TensorflowTensorProtoSchema),
                                  ),
                                  v.description(
                                    'Tensors contained within objects being serialized.',
                                  ),
                                ),
                                type_name: v.pipe(
                                  v.string(),
                                  v.description('Name of the type of objects being serialized.'),
                                ),
                              }),
                            ),
                            v.description(
                              'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                            ),
                          ),
                        ),
                      ),
                      version_number: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Protocol buffer representing a tensor.'),
                ),
              }),
            ),
            meta: v.partial(
              v.object({
                metrics: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.partial(
                      v.object({
                        key: v.string(),
                        type: MetricTypeSchema,
                        value: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                      }),
                    ),
                  ),
                ),
                puid: v.string(),
                requestPath: v.pipe(
                  v.record(v.string(), v.string()),
                  v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
                ),
                routing: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                  v.metadata({ examples: [{ router1: 1 }] }),
                ),
                tags: v.pipe(
                  v.record(v.string(), AnyValueSchema),
                  v.metadata({ examples: [{ mytag: 'myvalue' }] }),
                ),
              }),
            ),
            status: v.partial(
              v.object({
                code: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                info: v.string(),
                reason: v.string(),
                status: StatusStatusFlagSchema,
              }),
            ),
            strData: v.string(),
          }),
        ),
        response: v.partial(
          v.object({
            binData: v.string(),
            data: v.partial(
              v.object({
                names: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                ndarry: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AnyValueSchema),
                ),
                tensor: v.partial(
                  v.object({
                    shape: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                      ),
                    ),
                    values: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                  }),
                ),
                tftensor: v.pipe(
                  v.partial(
                    v.object({
                      bool_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                        ),
                      ),
                      dcomplex_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                        ),
                        v.description(
                          'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                        ),
                      ),
                      double_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                        ),
                        v.description('DT_DOUBLE.'),
                      ),
                      dtype: TensorflowDataTypeSchema,
                      float_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({
                                type: 'number',
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                          ),
                        ),
                        v.description('DT_FLOAT.'),
                      ),
                      half_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                minimum: -2147483648,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                          ),
                        ),
                        v.description(
                          "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                        ),
                      ),
                      int64_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      int_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                minimum: -2147483648,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                          ),
                        ),
                        v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                      ),
                      resource_handle_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(TensorflowResourceHandleProtoSchema),
                      ),
                      scomplex_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({
                                type: 'number',
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                          ),
                        ),
                        v.description(
                          'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                        ),
                      ),
                      string_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      tensor_content: v.pipe(
                        v.string(),
                        v.description(
                          'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                        ),
                      ),
                      tensor_shape: v.pipe(
                        v.partial(
                          v.object({
                            dim: v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(TensorShapeProtoDimSchema),
                              ),
                              v.description(
                                'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                              ),
                            ),
                            unknown_rank: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.description(
                                'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                        ),
                      ),
                      uint32_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      uint64_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      variant_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                metadata: v.pipe(
                                  v.string(),
                                  v.description('Portions of the object that are not Tensors.'),
                                ),
                                tensors: v.pipe(
                                  v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(TensorflowTensorProtoSchema),
                                  ),
                                  v.description(
                                    'Tensors contained within objects being serialized.',
                                  ),
                                ),
                                type_name: v.pipe(
                                  v.string(),
                                  v.description('Name of the type of objects being serialized.'),
                                ),
                              }),
                            ),
                            v.description(
                              'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                            ),
                          ),
                        ),
                      ),
                      version_number: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Protocol buffer representing a tensor.'),
                ),
              }),
            ),
            meta: v.partial(
              v.object({
                metrics: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.partial(
                      v.object({
                        key: v.string(),
                        type: MetricTypeSchema,
                        value: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                      }),
                    ),
                  ),
                ),
                puid: v.string(),
                requestPath: v.pipe(
                  v.record(v.string(), v.string()),
                  v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
                ),
                routing: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                  v.metadata({ examples: [{ router1: 1 }] }),
                ),
                tags: v.pipe(
                  v.record(v.string(), AnyValueSchema),
                  v.metadata({ examples: [{ mytag: 'myvalue' }] }),
                ),
              }),
            ),
            status: v.partial(
              v.object({
                code: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                info: v.string(),
                reason: v.string(),
                status: StatusStatusFlagSchema,
              }),
            ),
            strData: v.string(),
          }),
        ),
        reward: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        truth: v.partial(
          v.object({
            binData: v.string(),
            data: v.partial(
              v.object({
                names: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                ndarry: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AnyValueSchema),
                ),
                tensor: v.partial(
                  v.object({
                    shape: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                      ),
                    ),
                    values: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                  }),
                ),
                tftensor: v.pipe(
                  v.partial(
                    v.object({
                      bool_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                        ),
                      ),
                      dcomplex_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                        ),
                        v.description(
                          'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                        ),
                      ),
                      double_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                        ),
                        v.description('DT_DOUBLE.'),
                      ),
                      dtype: TensorflowDataTypeSchema,
                      float_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({
                                type: 'number',
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                          ),
                        ),
                        v.description('DT_FLOAT.'),
                      ),
                      half_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                minimum: -2147483648,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                          ),
                        ),
                        v.description(
                          "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                        ),
                      ),
                      int64_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      int_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                minimum: -2147483648,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                          ),
                        ),
                        v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                      ),
                      resource_handle_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(TensorflowResourceHandleProtoSchema),
                      ),
                      scomplex_val: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({
                                type: 'number',
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                          ),
                        ),
                        v.description(
                          'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                        ),
                      ),
                      string_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      tensor_content: v.pipe(
                        v.string(),
                        v.description(
                          'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                        ),
                      ),
                      tensor_shape: v.pipe(
                        v.partial(
                          v.object({
                            dim: v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(TensorShapeProtoDimSchema),
                              ),
                              v.description(
                                'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                              ),
                            ),
                            unknown_rank: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.description(
                                'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                        ),
                      ),
                      uint32_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                      ),
                      uint64_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      variant_val: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                metadata: v.pipe(
                                  v.string(),
                                  v.description('Portions of the object that are not Tensors.'),
                                ),
                                tensors: v.pipe(
                                  v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(TensorflowTensorProtoSchema),
                                  ),
                                  v.description(
                                    'Tensors contained within objects being serialized.',
                                  ),
                                ),
                                type_name: v.pipe(
                                  v.string(),
                                  v.description('Name of the type of objects being serialized.'),
                                ),
                              }),
                            ),
                            v.description(
                              'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                            ),
                          ),
                        ),
                      ),
                      version_number: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Protocol buffer representing a tensor.'),
                ),
              }),
            ),
            meta: v.partial(
              v.object({
                metrics: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.partial(
                      v.object({
                        key: v.string(),
                        type: MetricTypeSchema,
                        value: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                      }),
                    ),
                  ),
                ),
                puid: v.string(),
                requestPath: v.pipe(
                  v.record(v.string(), v.string()),
                  v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
                ),
                routing: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                  v.metadata({ examples: [{ router1: 1 }] }),
                ),
                tags: v.pipe(
                  v.record(v.string(), AnyValueSchema),
                  v.metadata({ examples: [{ mytag: 'myvalue' }] }),
                ),
              }),
            ),
            status: v.partial(
              v.object({
                code: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                info: v.string(),
                reason: v.string(),
                status: StatusStatusFlagSchema,
              }),
            ),
            strData: v.string(),
          }),
        ),
      }),
    ),
  }),
  response: SeldonMessageSchema,
})

export const postSendFeedbackHandler = defineHandler({
  form: v.partial(
    v.object({
      json: v.partial(
        v.object({
          request: v.partial(
            v.object({
              binData: v.string(),
              data: v.partial(
                v.object({
                  names: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  ndarry: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(AnyValueSchema),
                  ),
                  tensor: v.partial(
                    v.object({
                      shape: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        ),
                      ),
                      values: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                    }),
                  ),
                  tftensor: v.pipe(
                    v.partial(
                      v.object({
                        bool_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                          ),
                        ),
                        dcomplex_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                            ),
                          ),
                          v.description(
                            'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                          ),
                        ),
                        double_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                            ),
                          ),
                          v.description('DT_DOUBLE.'),
                        ),
                        dtype: TensorflowDataTypeSchema,
                        float_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                            ),
                          ),
                          v.description('DT_FLOAT.'),
                        ),
                        half_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                            ),
                          ),
                          v.description(
                            "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                          ),
                        ),
                        int64_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        int_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                            ),
                          ),
                          v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                        ),
                        resource_handle_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(TensorflowResourceHandleProtoSchema),
                        ),
                        scomplex_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                            ),
                          ),
                          v.description(
                            'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                          ),
                        ),
                        string_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        tensor_content: v.pipe(
                          v.string(),
                          v.description(
                            'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                          ),
                        ),
                        tensor_shape: v.pipe(
                          v.partial(
                            v.object({
                              dim: v.pipe(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(TensorShapeProtoDimSchema),
                                ),
                                v.description(
                                  'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                                ),
                              ),
                              unknown_rank: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                v.description(
                                  'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                          ),
                        ),
                        uint32_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                          ),
                        ),
                        uint64_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        variant_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  metadata: v.pipe(
                                    v.string(),
                                    v.description('Portions of the object that are not Tensors.'),
                                  ),
                                  tensors: v.pipe(
                                    v.pipe(
                                      v.unknown(),
                                      v.transform((input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      ),
                                      v.array(TensorflowTensorProtoSchema),
                                    ),
                                    v.description(
                                      'Tensors contained within objects being serialized.',
                                    ),
                                  ),
                                  type_name: v.pipe(
                                    v.string(),
                                    v.description('Name of the type of objects being serialized.'),
                                  ),
                                }),
                              ),
                              v.description(
                                'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                              ),
                            ),
                          ),
                        ),
                        version_number: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Protocol buffer representing a tensor.'),
                  ),
                }),
              ),
              meta: v.partial(
                v.object({
                  metrics: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.partial(
                        v.object({
                          key: v.string(),
                          type: MetricTypeSchema,
                          value: v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({
                              type: 'number',
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                        }),
                      ),
                    ),
                  ),
                  puid: v.string(),
                  requestPath: v.pipe(
                    v.record(v.string(), v.string()),
                    v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
                  ),
                  routing: v.pipe(
                    v.record(
                      v.string(),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    ),
                    v.metadata({ examples: [{ router1: 1 }] }),
                  ),
                  tags: v.pipe(
                    v.record(v.string(), AnyValueSchema),
                    v.metadata({ examples: [{ mytag: 'myvalue' }] }),
                  ),
                }),
              ),
              status: v.partial(
                v.object({
                  code: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  info: v.string(),
                  reason: v.string(),
                  status: StatusStatusFlagSchema,
                }),
              ),
              strData: v.string(),
            }),
          ),
          response: v.partial(
            v.object({
              binData: v.string(),
              data: v.partial(
                v.object({
                  names: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  ndarry: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(AnyValueSchema),
                  ),
                  tensor: v.partial(
                    v.object({
                      shape: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        ),
                      ),
                      values: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                    }),
                  ),
                  tftensor: v.pipe(
                    v.partial(
                      v.object({
                        bool_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                          ),
                        ),
                        dcomplex_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                            ),
                          ),
                          v.description(
                            'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                          ),
                        ),
                        double_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                            ),
                          ),
                          v.description('DT_DOUBLE.'),
                        ),
                        dtype: TensorflowDataTypeSchema,
                        float_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                            ),
                          ),
                          v.description('DT_FLOAT.'),
                        ),
                        half_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                            ),
                          ),
                          v.description(
                            "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                          ),
                        ),
                        int64_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        int_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                            ),
                          ),
                          v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                        ),
                        resource_handle_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(TensorflowResourceHandleProtoSchema),
                        ),
                        scomplex_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                            ),
                          ),
                          v.description(
                            'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                          ),
                        ),
                        string_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        tensor_content: v.pipe(
                          v.string(),
                          v.description(
                            'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                          ),
                        ),
                        tensor_shape: v.pipe(
                          v.partial(
                            v.object({
                              dim: v.pipe(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(TensorShapeProtoDimSchema),
                                ),
                                v.description(
                                  'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                                ),
                              ),
                              unknown_rank: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                v.description(
                                  'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                          ),
                        ),
                        uint32_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                          ),
                        ),
                        uint64_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        variant_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  metadata: v.pipe(
                                    v.string(),
                                    v.description('Portions of the object that are not Tensors.'),
                                  ),
                                  tensors: v.pipe(
                                    v.pipe(
                                      v.unknown(),
                                      v.transform((input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      ),
                                      v.array(TensorflowTensorProtoSchema),
                                    ),
                                    v.description(
                                      'Tensors contained within objects being serialized.',
                                    ),
                                  ),
                                  type_name: v.pipe(
                                    v.string(),
                                    v.description('Name of the type of objects being serialized.'),
                                  ),
                                }),
                              ),
                              v.description(
                                'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                              ),
                            ),
                          ),
                        ),
                        version_number: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Protocol buffer representing a tensor.'),
                  ),
                }),
              ),
              meta: v.partial(
                v.object({
                  metrics: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.partial(
                        v.object({
                          key: v.string(),
                          type: MetricTypeSchema,
                          value: v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({
                              type: 'number',
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                        }),
                      ),
                    ),
                  ),
                  puid: v.string(),
                  requestPath: v.pipe(
                    v.record(v.string(), v.string()),
                    v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
                  ),
                  routing: v.pipe(
                    v.record(
                      v.string(),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    ),
                    v.metadata({ examples: [{ router1: 1 }] }),
                  ),
                  tags: v.pipe(
                    v.record(v.string(), AnyValueSchema),
                    v.metadata({ examples: [{ mytag: 'myvalue' }] }),
                  ),
                }),
              ),
              status: v.partial(
                v.object({
                  code: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  info: v.string(),
                  reason: v.string(),
                  status: StatusStatusFlagSchema,
                }),
              ),
              strData: v.string(),
            }),
          ),
          reward: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          truth: v.partial(
            v.object({
              binData: v.string(),
              data: v.partial(
                v.object({
                  names: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  ndarry: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(AnyValueSchema),
                  ),
                  tensor: v.partial(
                    v.object({
                      shape: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        ),
                      ),
                      values: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                    }),
                  ),
                  tftensor: v.pipe(
                    v.partial(
                      v.object({
                        bool_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                          ),
                        ),
                        dcomplex_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                            ),
                          ),
                          v.description(
                            'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                          ),
                        ),
                        double_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                            ),
                          ),
                          v.description('DT_DOUBLE.'),
                        ),
                        dtype: TensorflowDataTypeSchema,
                        float_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                            ),
                          ),
                          v.description('DT_FLOAT.'),
                        ),
                        half_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                            ),
                          ),
                          v.description(
                            "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                          ),
                        ),
                        int64_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        int_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                            ),
                          ),
                          v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                        ),
                        resource_handle_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(TensorflowResourceHandleProtoSchema),
                        ),
                        scomplex_val: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                            ),
                          ),
                          v.description(
                            'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                          ),
                        ),
                        string_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        tensor_content: v.pipe(
                          v.string(),
                          v.description(
                            'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                          ),
                        ),
                        tensor_shape: v.pipe(
                          v.partial(
                            v.object({
                              dim: v.pipe(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(TensorShapeProtoDimSchema),
                                ),
                                v.description(
                                  'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                                ),
                              ),
                              unknown_rank: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                v.description(
                                  'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                          ),
                        ),
                        uint32_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                          ),
                        ),
                        uint64_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        variant_val: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  metadata: v.pipe(
                                    v.string(),
                                    v.description('Portions of the object that are not Tensors.'),
                                  ),
                                  tensors: v.pipe(
                                    v.pipe(
                                      v.unknown(),
                                      v.transform((input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      ),
                                      v.array(TensorflowTensorProtoSchema),
                                    ),
                                    v.description(
                                      'Tensors contained within objects being serialized.',
                                    ),
                                  ),
                                  type_name: v.pipe(
                                    v.string(),
                                    v.description('Name of the type of objects being serialized.'),
                                  ),
                                }),
                              ),
                              v.description(
                                'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                              ),
                            ),
                          ),
                        ),
                        version_number: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Protocol buffer representing a tensor.'),
                  ),
                }),
              ),
              meta: v.partial(
                v.object({
                  metrics: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.partial(
                        v.object({
                          key: v.string(),
                          type: MetricTypeSchema,
                          value: v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({
                              type: 'number',
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                        }),
                      ),
                    ),
                  ),
                  puid: v.string(),
                  requestPath: v.pipe(
                    v.record(v.string(), v.string()),
                    v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
                  ),
                  routing: v.pipe(
                    v.record(
                      v.string(),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    ),
                    v.metadata({ examples: [{ router1: 1 }] }),
                  ),
                  tags: v.pipe(
                    v.record(v.string(), AnyValueSchema),
                    v.metadata({ examples: [{ mytag: 'myvalue' }] }),
                  ),
                }),
              ),
              status: v.partial(
                v.object({
                  code: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  info: v.string(),
                  reason: v.string(),
                  status: StatusStatusFlagSchema,
                }),
              ),
              strData: v.string(),
            }),
          ),
        }),
      ),
    }),
  ),
  response: SeldonMessageSchema,
})

export const getTransformInputHandler = defineHandler({
  query: v.object({
    json: v.partial(
      v.object({
        binData: v.string(),
        data: v.partial(
          v.object({
            names: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            ndarry: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AnyValueSchema),
            ),
            tensor: v.partial(
              v.object({
                shape: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
                values: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                    ),
                  ),
                ),
              }),
            ),
            tftensor: v.pipe(
              v.partial(
                v.object({
                  bool_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                    ),
                  ),
                  dcomplex_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                    v.description(
                      'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                    ),
                  ),
                  double_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                    v.description('DT_DOUBLE.'),
                  ),
                  dtype: TensorflowDataTypeSchema,
                  float_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                      ),
                    ),
                    v.description('DT_FLOAT.'),
                  ),
                  half_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                      ),
                    ),
                    v.description(
                      "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                    ),
                  ),
                  int64_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  int_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                      ),
                    ),
                    v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                  ),
                  resource_handle_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TensorflowResourceHandleProtoSchema),
                  ),
                  scomplex_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                      ),
                    ),
                    v.description(
                      'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                    ),
                  ),
                  string_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  tensor_content: v.pipe(
                    v.string(),
                    v.description(
                      'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                    ),
                  ),
                  tensor_shape: v.pipe(
                    v.partial(
                      v.object({
                        dim: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(TensorShapeProtoDimSchema),
                          ),
                          v.description(
                            'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                          ),
                        ),
                        unknown_rank: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Shape of the tensor.  TODO(touts): sort out the 0-rank issues.'),
                  ),
                  uint32_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                    ),
                  ),
                  uint64_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  variant_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.partial(
                          v.object({
                            metadata: v.pipe(
                              v.string(),
                              v.description('Portions of the object that are not Tensors.'),
                            ),
                            tensors: v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(TensorflowTensorProtoSchema),
                              ),
                              v.description('Tensors contained within objects being serialized.'),
                            ),
                            type_name: v.pipe(
                              v.string(),
                              v.description('Name of the type of objects being serialized.'),
                            ),
                          }),
                        ),
                        v.description(
                          'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                        ),
                      ),
                    ),
                  ),
                  version_number: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(
                      'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                    ),
                  ),
                }),
              ),
              v.description('Protocol buffer representing a tensor.'),
            ),
          }),
        ),
        meta: v.partial(
          v.object({
            metrics: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    key: v.string(),
                    type: MetricTypeSchema,
                    value: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({
                        type: 'number',
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  }),
                ),
              ),
            ),
            puid: v.string(),
            requestPath: v.pipe(
              v.record(v.string(), v.string()),
              v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
            ),
            routing: v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
              v.metadata({ examples: [{ router1: 1 }] }),
            ),
            tags: v.pipe(
              v.record(v.string(), AnyValueSchema),
              v.metadata({ examples: [{ mytag: 'myvalue' }] }),
            ),
          }),
        ),
        status: v.partial(
          v.object({
            code: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            info: v.string(),
            reason: v.string(),
            status: StatusStatusFlagSchema,
          }),
        ),
        strData: v.string(),
      }),
    ),
  }),
  response: SeldonMessageSchema,
})

export const postTransformInputHandler = defineHandler({
  form: v.partial(
    v.object({
      json: v.partial(
        v.object({
          binData: v.string(),
          data: v.partial(
            v.object({
              names: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              ndarry: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AnyValueSchema),
              ),
              tensor: v.partial(
                v.object({
                  shape: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    ),
                  ),
                  values: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                    ),
                  ),
                }),
              ),
              tftensor: v.pipe(
                v.partial(
                  v.object({
                    bool_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                      ),
                    ),
                    dcomplex_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                      v.description(
                        'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                      ),
                    ),
                    double_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                      v.description('DT_DOUBLE.'),
                    ),
                    dtype: TensorflowDataTypeSchema,
                    float_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({
                              type: 'number',
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                        ),
                      ),
                      v.description('DT_FLOAT.'),
                    ),
                    half_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        ),
                      ),
                      v.description(
                        "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                      ),
                    ),
                    int64_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    int_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        ),
                      ),
                      v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                    ),
                    resource_handle_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(TensorflowResourceHandleProtoSchema),
                    ),
                    scomplex_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({
                              type: 'number',
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                        ),
                      ),
                      v.description(
                        'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                      ),
                    ),
                    string_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    tensor_content: v.pipe(
                      v.string(),
                      v.description(
                        'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                      ),
                    ),
                    tensor_shape: v.pipe(
                      v.partial(
                        v.object({
                          dim: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(TensorShapeProtoDimSchema),
                            ),
                            v.description(
                              'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                            ),
                          ),
                          unknown_rank: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                      ),
                    ),
                    uint32_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                      ),
                    ),
                    uint64_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    variant_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              metadata: v.pipe(
                                v.string(),
                                v.description('Portions of the object that are not Tensors.'),
                              ),
                              tensors: v.pipe(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(TensorflowTensorProtoSchema),
                                ),
                                v.description('Tensors contained within objects being serialized.'),
                              ),
                              type_name: v.pipe(
                                v.string(),
                                v.description('Name of the type of objects being serialized.'),
                              ),
                            }),
                          ),
                          v.description(
                            'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                          ),
                        ),
                      ),
                    ),
                    version_number: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description(
                        'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                      ),
                    ),
                  }),
                ),
                v.description('Protocol buffer representing a tensor.'),
              ),
            }),
          ),
          meta: v.partial(
            v.object({
              metrics: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      key: v.string(),
                      type: MetricTypeSchema,
                      value: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({
                          type: 'number',
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                    }),
                  ),
                ),
              ),
              puid: v.string(),
              requestPath: v.pipe(
                v.record(v.string(), v.string()),
                v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
              ),
              routing: v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                ),
                v.metadata({ examples: [{ router1: 1 }] }),
              ),
              tags: v.pipe(
                v.record(v.string(), AnyValueSchema),
                v.metadata({ examples: [{ mytag: 'myvalue' }] }),
              ),
            }),
          ),
          status: v.partial(
            v.object({
              code: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              info: v.string(),
              reason: v.string(),
              status: StatusStatusFlagSchema,
            }),
          ),
          strData: v.string(),
        }),
      ),
    }),
  ),
  response: SeldonMessageSchema,
})

export const getTransformOutputHandler = defineHandler({
  query: v.object({
    json: v.partial(
      v.object({
        binData: v.string(),
        data: v.partial(
          v.object({
            names: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            ndarry: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AnyValueSchema),
            ),
            tensor: v.partial(
              v.object({
                shape: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
                values: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                    ),
                  ),
                ),
              }),
            ),
            tftensor: v.pipe(
              v.partial(
                v.object({
                  bool_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                    ),
                  ),
                  dcomplex_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                    v.description(
                      'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                    ),
                  ),
                  double_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                    v.description('DT_DOUBLE.'),
                  ),
                  dtype: TensorflowDataTypeSchema,
                  float_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                      ),
                    ),
                    v.description('DT_FLOAT.'),
                  ),
                  half_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                      ),
                    ),
                    v.description(
                      "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                    ),
                  ),
                  int64_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  int_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                      ),
                    ),
                    v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                  ),
                  resource_handle_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TensorflowResourceHandleProtoSchema),
                  ),
                  scomplex_val: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                      ),
                    ),
                    v.description(
                      'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                    ),
                  ),
                  string_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  tensor_content: v.pipe(
                    v.string(),
                    v.description(
                      'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                    ),
                  ),
                  tensor_shape: v.pipe(
                    v.partial(
                      v.object({
                        dim: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(TensorShapeProtoDimSchema),
                          ),
                          v.description(
                            'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                          ),
                        ),
                        unknown_rank: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Shape of the tensor.  TODO(touts): sort out the 0-rank issues.'),
                  ),
                  uint32_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                    ),
                  ),
                  uint64_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  variant_val: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.partial(
                          v.object({
                            metadata: v.pipe(
                              v.string(),
                              v.description('Portions of the object that are not Tensors.'),
                            ),
                            tensors: v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(TensorflowTensorProtoSchema),
                              ),
                              v.description('Tensors contained within objects being serialized.'),
                            ),
                            type_name: v.pipe(
                              v.string(),
                              v.description('Name of the type of objects being serialized.'),
                            ),
                          }),
                        ),
                        v.description(
                          'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                        ),
                      ),
                    ),
                  ),
                  version_number: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(
                      'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                    ),
                  ),
                }),
              ),
              v.description('Protocol buffer representing a tensor.'),
            ),
          }),
        ),
        meta: v.partial(
          v.object({
            metrics: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    key: v.string(),
                    type: MetricTypeSchema,
                    value: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({
                        type: 'number',
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  }),
                ),
              ),
            ),
            puid: v.string(),
            requestPath: v.pipe(
              v.record(v.string(), v.string()),
              v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
            ),
            routing: v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
              v.metadata({ examples: [{ router1: 1 }] }),
            ),
            tags: v.pipe(
              v.record(v.string(), AnyValueSchema),
              v.metadata({ examples: [{ mytag: 'myvalue' }] }),
            ),
          }),
        ),
        status: v.partial(
          v.object({
            code: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            info: v.string(),
            reason: v.string(),
            status: StatusStatusFlagSchema,
          }),
        ),
        strData: v.string(),
      }),
    ),
  }),
  response: SeldonMessageSchema,
})

export const postTransformOutputHandler = defineHandler({
  form: v.partial(
    v.object({
      json: v.partial(
        v.object({
          binData: v.string(),
          data: v.partial(
            v.object({
              names: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              ndarry: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AnyValueSchema),
              ),
              tensor: v.partial(
                v.object({
                  shape: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    ),
                  ),
                  values: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                    ),
                  ),
                }),
              ),
              tftensor: v.pipe(
                v.partial(
                  v.object({
                    bool_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                      ),
                    ),
                    dcomplex_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                      v.description(
                        'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                      ),
                    ),
                    double_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                      v.description('DT_DOUBLE.'),
                    ),
                    dtype: TensorflowDataTypeSchema,
                    float_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({
                              type: 'number',
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                        ),
                      ),
                      v.description('DT_FLOAT.'),
                    ),
                    half_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        ),
                      ),
                      v.description(
                        "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                      ),
                    ),
                    int64_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    int_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        ),
                      ),
                      v.description('DT_INT32, DT_INT16, DT_INT8, DT_UINT8.'),
                    ),
                    resource_handle_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(TensorflowResourceHandleProtoSchema),
                    ),
                    scomplex_val: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({
                              type: 'number',
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                        ),
                      ),
                      v.description(
                        'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                      ),
                    ),
                    string_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    tensor_content: v.pipe(
                      v.string(),
                      v.description(
                        'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                      ),
                    ),
                    tensor_shape: v.pipe(
                      v.partial(
                        v.object({
                          dim: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(TensorShapeProtoDimSchema),
                            ),
                            v.description(
                              'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                            ),
                          ),
                          unknown_rank: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                      ),
                    ),
                    uint32_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                      ),
                    ),
                    uint64_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    variant_val: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              metadata: v.pipe(
                                v.string(),
                                v.description('Portions of the object that are not Tensors.'),
                              ),
                              tensors: v.pipe(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(TensorflowTensorProtoSchema),
                                ),
                                v.description('Tensors contained within objects being serialized.'),
                              ),
                              type_name: v.pipe(
                                v.string(),
                                v.description('Name of the type of objects being serialized.'),
                              ),
                            }),
                          ),
                          v.description(
                            'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                          ),
                        ),
                      ),
                    ),
                    version_number: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description(
                        'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                      ),
                    ),
                  }),
                ),
                v.description('Protocol buffer representing a tensor.'),
              ),
            }),
          ),
          meta: v.partial(
            v.object({
              metrics: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      key: v.string(),
                      type: MetricTypeSchema,
                      value: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({
                          type: 'number',
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                    }),
                  ),
                ),
              ),
              puid: v.string(),
              requestPath: v.pipe(
                v.record(v.string(), v.string()),
                v.metadata({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] }),
              ),
              routing: v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                ),
                v.metadata({ examples: [{ router1: 1 }] }),
              ),
              tags: v.pipe(
                v.record(v.string(), AnyValueSchema),
                v.metadata({ examples: [{ mytag: 'myvalue' }] }),
              ),
            }),
          ),
          status: v.partial(
            v.object({
              code: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              info: v.string(),
              reason: v.string(),
              status: StatusStatusFlagSchema,
            }),
          ),
          strData: v.string(),
        }),
      ),
    }),
  ),
  response: SeldonMessageSchema,
})
