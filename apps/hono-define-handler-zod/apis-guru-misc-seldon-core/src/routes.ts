import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AnyValueSchema = z
  .any()
  .meta({ description: 'Can be anything: string, number, array, object, etc.' })

export type AnyValue = z.infer<typeof AnyValueSchema>

export const TensorSchema = z.object({
  shape: z.array(z.int32()).exactOptional(),
  values: z.array(z.number()).exactOptional(),
})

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
      '- DT_INVALID: Not a legal value for DataType.  Used to indicate a DataType field\nhas not been set.\n - DT_FLOAT: Data types that all computation devices are expected to be\ncapable to support.\n - DT_FLOAT_REF: Do not use!  These are only for parameters.  Every enum above\nshould have a corresponding value below (verified by types_test).',
  })

export type TensorflowDataType = z.infer<typeof TensorflowDataTypeSchema>

export const TensorflowResourceHandleProtoSchema = z
  .object({
    container: z
      .string()
      .meta({ description: 'Container in which this resource is placed.' })
      .exactOptional(),
    device: z
      .string()
      .meta({ description: 'Unique name for the device containing the resource.' })
      .exactOptional(),
    hash_code: z
      .string()
      .meta({
        description:
          'Hash code for the type of the resource. Is only valid in the same device\nand in the same execution.',
      })
      .exactOptional(),
    maybe_type_name: z
      .string()
      .meta({
        description:
          'For debug-only, the name of the type pointed to by this handle, if\navailable.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Unique name of this resource.' }).exactOptional(),
  })
  .meta({
    description:
      'Protocol buffer representing a handle to a tensorflow resource. Handles are\nnot valid across executions, but can be serialized back and forth from within\na single run.',
  })

export type TensorflowResourceHandleProto = z.infer<typeof TensorflowResourceHandleProtoSchema>

export const TensorShapeProtoDimSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Optional name of the tensor dimension.' })
      .exactOptional(),
    size: z
      .string()
      .meta({
        description:
          'Size of the tensor in that dimension.\nThis value must be >= -1, but values of -1 are reserved for "unknown"\nshapes (values of -1 mean "unknown" dimension).  Certain wrappers\nthat work with TensorShapeProto may fail at runtime when deserializing\na TensorShapeProto containing a dim value of -1.',
      })
      .exactOptional(),
  })
  .meta({ description: 'One dimension of the tensor.' })

export type TensorShapeProtoDim = z.infer<typeof TensorShapeProtoDimSchema>

export const TensorflowTensorShapeProtoSchema = z
  .object({
    dim: z
      .array(TensorShapeProtoDimSchema)
      .meta({
        description:
          'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
      })
      .exactOptional(),
    unknown_rank: z
      .boolean()
      .meta({
        description:
          'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Dimensions of a tensor.' })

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
  .object({
    bool_val: z.array(z.boolean()).exactOptional(),
    dcomplex_val: z
      .array(z.number())
      .meta({
        description:
          'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
      })
      .exactOptional(),
    double_val: z.array(z.number()).meta({ description: 'DT_DOUBLE.' }).exactOptional(),
    dtype: TensorflowDataTypeSchema.exactOptional(),
    float_val: z.array(z.float32()).meta({ description: 'DT_FLOAT.' }).exactOptional(),
    half_val: z
      .array(z.int32())
      .meta({
        description:
          "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
      })
      .exactOptional(),
    int64_val: z.array(z.string()).exactOptional(),
    int_val: z
      .array(z.int32())
      .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
      .exactOptional(),
    resource_handle_val: z.array(TensorflowResourceHandleProtoSchema).exactOptional(),
    scomplex_val: z
      .array(z.float32())
      .meta({
        description:
          'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
      })
      .exactOptional(),
    string_val: z.array(z.string()).exactOptional(),
    tensor_content: z
      .string()
      .meta({
        description:
          'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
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
      .exactOptional(),
    uint64_val: z.array(z.string()).exactOptional(),
    variant_val: z.array(z.lazy(() => TensorflowVariantTensorDataProtoSchema)).exactOptional(),
    version_number: z
      .int32()
      .meta({
        description:
          'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Protocol buffer representing a tensor.' })

export type TensorflowTensorProto = z.infer<typeof TensorflowTensorProtoSchema>

type TensorflowVariantTensorDataProtoType = {
  metadata?: string
  tensors?: z.infer<typeof TensorflowTensorProtoSchema>[]
  type_name?: string
}

export const TensorflowVariantTensorDataProtoSchema: z.ZodType<TensorflowVariantTensorDataProtoType> =
  z
    .object({
      metadata: z
        .string()
        .meta({ description: 'Portions of the object that are not Tensors.' })
        .exactOptional(),
      tensors: z
        .array(z.lazy(() => TensorflowTensorProtoSchema))
        .meta({ description: 'Tensors contained within objects being serialized.' })
        .exactOptional(),
      type_name: z
        .string()
        .meta({ description: 'Name of the type of objects being serialized.' })
        .exactOptional(),
    })
    .meta({
      description: 'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
    })

export type TensorflowVariantTensorDataProto = z.infer<
  typeof TensorflowVariantTensorDataProtoSchema
>

export const DefaultDataSchema = z.object({
  names: z.array(z.string()).exactOptional(),
  ndarry: z.array(AnyValueSchema).exactOptional(),
  tensor: TensorSchema.exactOptional(),
  tftensor: TensorflowTensorProtoSchema.exactOptional(),
})

export type DefaultData = z.infer<typeof DefaultDataSchema>

export const MetricTypeSchema = z.enum(['COUNTER', 'GAUGE', 'TIMER']).default('COUNTER')

export type MetricType = z.infer<typeof MetricTypeSchema>

export const MetricSchema = z.object({
  key: z.string().exactOptional(),
  type: MetricTypeSchema.exactOptional(),
  value: z.float32().exactOptional(),
})

export type Metric = z.infer<typeof MetricSchema>

export const MetaSchema = z.object({
  metrics: z.array(MetricSchema).exactOptional(),
  puid: z.string().exactOptional(),
  requestPath: z
    .record(z.string(), z.string())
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

export type Meta = z.infer<typeof MetaSchema>

export const StatusStatusFlagSchema = z.enum(['SUCCESS', 'FAILURE']).default('SUCCESS')

export type StatusStatusFlag = z.infer<typeof StatusStatusFlagSchema>

export const StatusSchema = z.object({
  code: z.int32().exactOptional(),
  info: z.string().exactOptional(),
  reason: z.string().exactOptional(),
  status: StatusStatusFlagSchema.exactOptional(),
})

export type Status = z.infer<typeof StatusSchema>

export const SeldonMessageSchema = z.object({
  binData: z.string().exactOptional(),
  data: DefaultDataSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  status: StatusSchema.exactOptional(),
  strData: z.string().exactOptional(),
})

export type SeldonMessage = z.infer<typeof SeldonMessageSchema>

export const FeedbackSchema = z.object({
  request: SeldonMessageSchema.exactOptional(),
  response: SeldonMessageSchema.exactOptional(),
  reward: z.float32().exactOptional(),
  truth: SeldonMessageSchema.exactOptional(),
})

export type Feedback = z.infer<typeof FeedbackSchema>

export const SeldonMessageListSchema = z.object({
  seldonMessages: z.array(SeldonMessageSchema).exactOptional(),
})

export type SeldonMessageList = z.infer<typeof SeldonMessageListSchema>

export const getAggregateHandler = defineHandler({
  query: z.object({
    body: z.object({
      seldonMessages: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              binData: z.string().exactOptional(),
              data: z
                .object({
                  names: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  ndarry: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(AnyValueSchema),
                    )
                    .exactOptional(),
                  tensor: z
                    .object({
                      shape: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.int32(),
                            ),
                          ),
                        )
                        .exactOptional(),
                      values: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                          ),
                        )
                        .exactOptional(),
                    })
                    .exactOptional(),
                  tftensor: z
                    .object({
                      bool_val: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.stringbool()),
                        )
                        .exactOptional(),
                      dcomplex_val: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                        })
                        .exactOptional(),
                      double_val: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                          ),
                        )
                        .meta({ description: 'DT_DOUBLE.' })
                        .exactOptional(),
                      dtype: TensorflowDataTypeSchema.exactOptional(),
                      float_val: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.float32(),
                            ),
                          ),
                        )
                        .meta({ description: 'DT_FLOAT.' })
                        .exactOptional(),
                      half_val: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.int32(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                        })
                        .exactOptional(),
                      int64_val: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .exactOptional(),
                      int_val: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.int32(),
                            ),
                          ),
                        )
                        .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                        .exactOptional(),
                      resource_handle_val: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(TensorflowResourceHandleProtoSchema),
                        )
                        .exactOptional(),
                      scomplex_val: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.float32(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                        })
                        .exactOptional(),
                      string_val: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .exactOptional(),
                      tensor_content: z
                        .string()
                        .meta({
                          description:
                            'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                        })
                        .exactOptional(),
                      tensor_shape: z
                        .object({
                          dim: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(TensorShapeProtoDimSchema),
                            )
                            .meta({
                              description:
                                'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                            })
                            .exactOptional(),
                          unknown_rank: z
                            .stringbool()
                            .meta({
                              description:
                                'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                        })
                        .exactOptional(),
                      uint32_val: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.coerce.bigint().pipe(z.int64())),
                        )
                        .exactOptional(),
                      uint64_val: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .exactOptional(),
                      variant_val: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z
                              .object({
                                metadata: z
                                  .string()
                                  .meta({
                                    description: 'Portions of the object that are not Tensors.',
                                  })
                                  .exactOptional(),
                                tensors: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(TensorflowTensorProtoSchema),
                                  )
                                  .meta({
                                    description:
                                      'Tensors contained within objects being serialized.',
                                  })
                                  .exactOptional(),
                                type_name: z
                                  .string()
                                  .meta({
                                    description: 'Name of the type of objects being serialized.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                              }),
                          ),
                        )
                        .exactOptional(),
                      version_number: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        )
                        .meta({
                          description:
                            'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Protocol buffer representing a tensor.' })
                    .exactOptional(),
                })
                .exactOptional(),
              meta: z
                .object({
                  metrics: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          key: z.string().exactOptional(),
                          type: MetricTypeSchema.exactOptional(),
                          value: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.float32(),
                            )
                            .exactOptional(),
                        }),
                      ),
                    )
                    .exactOptional(),
                  puid: z.string().exactOptional(),
                  requestPath: z
                    .record(z.string(), z.string())
                    .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
                    .exactOptional(),
                  routing: z
                    .record(
                      z.string(),
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      ),
                    )
                    .meta({ examples: [{ router1: 1 }] })
                    .exactOptional(),
                  tags: z
                    .record(z.string(), AnyValueSchema)
                    .meta({ examples: [{ mytag: 'myvalue' }] })
                    .exactOptional(),
                })
                .exactOptional(),
              status: z
                .object({
                  code: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    )
                    .exactOptional(),
                  info: z.string().exactOptional(),
                  reason: z.string().exactOptional(),
                  status: StatusStatusFlagSchema.exactOptional(),
                })
                .exactOptional(),
              strData: z.string().exactOptional(),
            }),
          ),
        )
        .exactOptional(),
    }),
  }),
  response: SeldonMessageSchema,
})

export const postAggregateHandler = defineHandler({
  form: z.object({
    json: z
      .object({
        seldonMessages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                binData: z.string().exactOptional(),
                data: z
                  .object({
                    names: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .exactOptional(),
                    ndarry: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(AnyValueSchema),
                      )
                      .exactOptional(),
                    tensor: z
                      .object({
                        shape: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.int32(),
                              ),
                            ),
                          )
                          .exactOptional(),
                        values: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            ),
                          )
                          .exactOptional(),
                      })
                      .exactOptional(),
                    tftensor: z
                      .object({
                        bool_val: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.stringbool()),
                          )
                          .exactOptional(),
                        dcomplex_val: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                          })
                          .exactOptional(),
                        double_val: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            ),
                          )
                          .meta({ description: 'DT_DOUBLE.' })
                          .exactOptional(),
                        dtype: TensorflowDataTypeSchema.exactOptional(),
                        float_val: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.float32(),
                              ),
                            ),
                          )
                          .meta({ description: 'DT_FLOAT.' })
                          .exactOptional(),
                        half_val: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.int32(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                          })
                          .exactOptional(),
                        int64_val: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string()),
                          )
                          .exactOptional(),
                        int_val: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.int32(),
                              ),
                            ),
                          )
                          .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                          .exactOptional(),
                        resource_handle_val: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(TensorflowResourceHandleProtoSchema),
                          )
                          .exactOptional(),
                        scomplex_val: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.float32(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                          })
                          .exactOptional(),
                        string_val: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string()),
                          )
                          .exactOptional(),
                        tensor_content: z
                          .string()
                          .meta({
                            description:
                              'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                          })
                          .exactOptional(),
                        tensor_shape: z
                          .object({
                            dim: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(TensorShapeProtoDimSchema),
                              )
                              .meta({
                                description:
                                  'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                              })
                              .exactOptional(),
                            unknown_rank: z
                              .stringbool()
                              .meta({
                                description:
                                  'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                          })
                          .exactOptional(),
                        uint32_val: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.coerce.bigint().pipe(z.int64())),
                          )
                          .exactOptional(),
                        uint64_val: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string()),
                          )
                          .exactOptional(),
                        variant_val: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z
                                .object({
                                  metadata: z
                                    .string()
                                    .meta({
                                      description: 'Portions of the object that are not Tensors.',
                                    })
                                    .exactOptional(),
                                  tensors: z
                                    .preprocess(
                                      (val) =>
                                        val === undefined || Array.isArray(val) ? val : [val],
                                      z.array(TensorflowTensorProtoSchema),
                                    )
                                    .meta({
                                      description:
                                        'Tensors contained within objects being serialized.',
                                    })
                                    .exactOptional(),
                                  type_name: z
                                    .string()
                                    .meta({
                                      description: 'Name of the type of objects being serialized.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                                }),
                            ),
                          )
                          .exactOptional(),
                        version_number: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description:
                              'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Protocol buffer representing a tensor.' })
                      .exactOptional(),
                  })
                  .exactOptional(),
                meta: z
                  .object({
                    metrics: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.object({
                            key: z.string().exactOptional(),
                            type: MetricTypeSchema.exactOptional(),
                            value: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.float32(),
                              )
                              .exactOptional(),
                          }),
                        ),
                      )
                      .exactOptional(),
                    puid: z.string().exactOptional(),
                    requestPath: z
                      .record(z.string(), z.string())
                      .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
                      .exactOptional(),
                    routing: z
                      .record(
                        z.string(),
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        ),
                      )
                      .meta({ examples: [{ router1: 1 }] })
                      .exactOptional(),
                    tags: z
                      .record(z.string(), AnyValueSchema)
                      .meta({ examples: [{ mytag: 'myvalue' }] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                status: z
                  .object({
                    code: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    info: z.string().exactOptional(),
                    reason: z.string().exactOptional(),
                    status: StatusStatusFlagSchema.exactOptional(),
                  })
                  .exactOptional(),
                strData: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: SeldonMessageSchema,
})

export const getPredictHandler = defineHandler({
  query: z.object({
    json: z.object({
      binData: z.string().exactOptional(),
      data: z
        .object({
          names: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .exactOptional(),
          ndarry: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AnyValueSchema),
            )
            .exactOptional(),
          tensor: z
            .object({
              shape: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  ),
                )
                .exactOptional(),
              values: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                  ),
                )
                .exactOptional(),
            })
            .exactOptional(),
          tftensor: z
            .object({
              bool_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.stringbool()),
                )
                .exactOptional(),
              dcomplex_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                  ),
                )
                .meta({
                  description:
                    'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                })
                .exactOptional(),
              double_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                  ),
                )
                .meta({ description: 'DT_DOUBLE.' })
                .exactOptional(),
              dtype: TensorflowDataTypeSchema.exactOptional(),
              float_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    ),
                  ),
                )
                .meta({ description: 'DT_FLOAT.' })
                .exactOptional(),
              half_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  ),
                )
                .meta({
                  description:
                    "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                })
                .exactOptional(),
              int64_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              int_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  ),
                )
                .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                .exactOptional(),
              resource_handle_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(TensorflowResourceHandleProtoSchema),
                )
                .exactOptional(),
              scomplex_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    ),
                  ),
                )
                .meta({
                  description:
                    'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                })
                .exactOptional(),
              string_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              tensor_content: z
                .string()
                .meta({
                  description:
                    'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                })
                .exactOptional(),
              tensor_shape: z
                .object({
                  dim: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(TensorShapeProtoDimSchema),
                    )
                    .meta({
                      description:
                        'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                    })
                    .exactOptional(),
                  unknown_rank: z
                    .stringbool()
                    .meta({
                      description:
                        'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                })
                .exactOptional(),
              uint32_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.coerce.bigint().pipe(z.int64())),
                )
                .exactOptional(),
              uint64_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              variant_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .object({
                        metadata: z
                          .string()
                          .meta({ description: 'Portions of the object that are not Tensors.' })
                          .exactOptional(),
                        tensors: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(TensorflowTensorProtoSchema),
                          )
                          .meta({
                            description: 'Tensors contained within objects being serialized.',
                          })
                          .exactOptional(),
                        type_name: z
                          .string()
                          .meta({ description: 'Name of the type of objects being serialized.' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                      }),
                  ),
                )
                .exactOptional(),
              version_number: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Protocol buffer representing a tensor.' })
            .exactOptional(),
        })
        .exactOptional(),
      meta: z
        .object({
          metrics: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  key: z.string().exactOptional(),
                  type: MetricTypeSchema.exactOptional(),
                  value: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    )
                    .exactOptional(),
                }),
              ),
            )
            .exactOptional(),
          puid: z.string().exactOptional(),
          requestPath: z
            .record(z.string(), z.string())
            .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
            .exactOptional(),
          routing: z
            .record(
              z.string(),
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            )
            .meta({ examples: [{ router1: 1 }] })
            .exactOptional(),
          tags: z
            .record(z.string(), AnyValueSchema)
            .meta({ examples: [{ mytag: 'myvalue' }] })
            .exactOptional(),
        })
        .exactOptional(),
      status: z
        .object({
          code: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .exactOptional(),
          info: z.string().exactOptional(),
          reason: z.string().exactOptional(),
          status: StatusStatusFlagSchema.exactOptional(),
        })
        .exactOptional(),
      strData: z.string().exactOptional(),
    }),
  }),
  response: SeldonMessageSchema,
})

export const postPredictHandler = defineHandler({
  form: z.object({
    json: z
      .object({
        binData: z.string().exactOptional(),
        data: z
          .object({
            names: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .exactOptional(),
            ndarry: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(AnyValueSchema),
              )
              .exactOptional(),
            tensor: z
              .object({
                shape: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      ),
                    ),
                  )
                  .exactOptional(),
                values: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            tftensor: z
              .object({
                bool_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.stringbool()),
                  )
                  .exactOptional(),
                dcomplex_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .meta({
                    description:
                      'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                  })
                  .exactOptional(),
                double_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .meta({ description: 'DT_DOUBLE.' })
                  .exactOptional(),
                dtype: TensorflowDataTypeSchema.exactOptional(),
                float_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      ),
                    ),
                  )
                  .meta({ description: 'DT_FLOAT.' })
                  .exactOptional(),
                half_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      ),
                    ),
                  )
                  .meta({
                    description:
                      "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                  })
                  .exactOptional(),
                int64_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                int_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      ),
                    ),
                  )
                  .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                  .exactOptional(),
                resource_handle_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TensorflowResourceHandleProtoSchema),
                  )
                  .exactOptional(),
                scomplex_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      ),
                    ),
                  )
                  .meta({
                    description:
                      'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                  })
                  .exactOptional(),
                string_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                tensor_content: z
                  .string()
                  .meta({
                    description:
                      'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                  })
                  .exactOptional(),
                tensor_shape: z
                  .object({
                    dim: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(TensorShapeProtoDimSchema),
                      )
                      .meta({
                        description:
                          'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                      })
                      .exactOptional(),
                    unknown_rank: z
                      .stringbool()
                      .meta({
                        description:
                          'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                  })
                  .exactOptional(),
                uint32_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .exactOptional(),
                uint64_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                variant_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z
                        .object({
                          metadata: z
                            .string()
                            .meta({ description: 'Portions of the object that are not Tensors.' })
                            .exactOptional(),
                          tensors: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(TensorflowTensorProtoSchema),
                            )
                            .meta({
                              description: 'Tensors contained within objects being serialized.',
                            })
                            .exactOptional(),
                          type_name: z
                            .string()
                            .meta({ description: 'Name of the type of objects being serialized.' })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                        }),
                    ),
                  )
                  .exactOptional(),
                version_number: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({
                    description:
                      'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Protocol buffer representing a tensor.' })
              .exactOptional(),
          })
          .exactOptional(),
        meta: z
          .object({
            metrics: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    key: z.string().exactOptional(),
                    type: MetricTypeSchema.exactOptional(),
                    value: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            puid: z.string().exactOptional(),
            requestPath: z
              .record(z.string(), z.string())
              .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
              .exactOptional(),
            routing: z
              .record(
                z.string(),
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                ),
              )
              .meta({ examples: [{ router1: 1 }] })
              .exactOptional(),
            tags: z
              .record(z.string(), AnyValueSchema)
              .meta({ examples: [{ mytag: 'myvalue' }] })
              .exactOptional(),
          })
          .exactOptional(),
        status: z
          .object({
            code: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            info: z.string().exactOptional(),
            reason: z.string().exactOptional(),
            status: StatusStatusFlagSchema.exactOptional(),
          })
          .exactOptional(),
        strData: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
  response: SeldonMessageSchema,
})

export const getRouteHandler = defineHandler({
  query: z.object({
    json: z.object({
      binData: z.string().exactOptional(),
      data: z
        .object({
          names: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .exactOptional(),
          ndarry: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AnyValueSchema),
            )
            .exactOptional(),
          tensor: z
            .object({
              shape: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  ),
                )
                .exactOptional(),
              values: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                  ),
                )
                .exactOptional(),
            })
            .exactOptional(),
          tftensor: z
            .object({
              bool_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.stringbool()),
                )
                .exactOptional(),
              dcomplex_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                  ),
                )
                .meta({
                  description:
                    'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                })
                .exactOptional(),
              double_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                  ),
                )
                .meta({ description: 'DT_DOUBLE.' })
                .exactOptional(),
              dtype: TensorflowDataTypeSchema.exactOptional(),
              float_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    ),
                  ),
                )
                .meta({ description: 'DT_FLOAT.' })
                .exactOptional(),
              half_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  ),
                )
                .meta({
                  description:
                    "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                })
                .exactOptional(),
              int64_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              int_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  ),
                )
                .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                .exactOptional(),
              resource_handle_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(TensorflowResourceHandleProtoSchema),
                )
                .exactOptional(),
              scomplex_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    ),
                  ),
                )
                .meta({
                  description:
                    'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                })
                .exactOptional(),
              string_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              tensor_content: z
                .string()
                .meta({
                  description:
                    'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                })
                .exactOptional(),
              tensor_shape: z
                .object({
                  dim: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(TensorShapeProtoDimSchema),
                    )
                    .meta({
                      description:
                        'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                    })
                    .exactOptional(),
                  unknown_rank: z
                    .stringbool()
                    .meta({
                      description:
                        'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                })
                .exactOptional(),
              uint32_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.coerce.bigint().pipe(z.int64())),
                )
                .exactOptional(),
              uint64_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              variant_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .object({
                        metadata: z
                          .string()
                          .meta({ description: 'Portions of the object that are not Tensors.' })
                          .exactOptional(),
                        tensors: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(TensorflowTensorProtoSchema),
                          )
                          .meta({
                            description: 'Tensors contained within objects being serialized.',
                          })
                          .exactOptional(),
                        type_name: z
                          .string()
                          .meta({ description: 'Name of the type of objects being serialized.' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                      }),
                  ),
                )
                .exactOptional(),
              version_number: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Protocol buffer representing a tensor.' })
            .exactOptional(),
        })
        .exactOptional(),
      meta: z
        .object({
          metrics: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  key: z.string().exactOptional(),
                  type: MetricTypeSchema.exactOptional(),
                  value: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    )
                    .exactOptional(),
                }),
              ),
            )
            .exactOptional(),
          puid: z.string().exactOptional(),
          requestPath: z
            .record(z.string(), z.string())
            .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
            .exactOptional(),
          routing: z
            .record(
              z.string(),
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            )
            .meta({ examples: [{ router1: 1 }] })
            .exactOptional(),
          tags: z
            .record(z.string(), AnyValueSchema)
            .meta({ examples: [{ mytag: 'myvalue' }] })
            .exactOptional(),
        })
        .exactOptional(),
      status: z
        .object({
          code: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .exactOptional(),
          info: z.string().exactOptional(),
          reason: z.string().exactOptional(),
          status: StatusStatusFlagSchema.exactOptional(),
        })
        .exactOptional(),
      strData: z.string().exactOptional(),
    }),
  }),
  response: SeldonMessageSchema,
})

export const postRouteHandler = defineHandler({
  form: z.object({
    json: z
      .object({
        binData: z.string().exactOptional(),
        data: z
          .object({
            names: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .exactOptional(),
            ndarry: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(AnyValueSchema),
              )
              .exactOptional(),
            tensor: z
              .object({
                shape: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      ),
                    ),
                  )
                  .exactOptional(),
                values: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            tftensor: z
              .object({
                bool_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.stringbool()),
                  )
                  .exactOptional(),
                dcomplex_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .meta({
                    description:
                      'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                  })
                  .exactOptional(),
                double_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .meta({ description: 'DT_DOUBLE.' })
                  .exactOptional(),
                dtype: TensorflowDataTypeSchema.exactOptional(),
                float_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      ),
                    ),
                  )
                  .meta({ description: 'DT_FLOAT.' })
                  .exactOptional(),
                half_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      ),
                    ),
                  )
                  .meta({
                    description:
                      "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                  })
                  .exactOptional(),
                int64_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                int_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      ),
                    ),
                  )
                  .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                  .exactOptional(),
                resource_handle_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TensorflowResourceHandleProtoSchema),
                  )
                  .exactOptional(),
                scomplex_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      ),
                    ),
                  )
                  .meta({
                    description:
                      'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                  })
                  .exactOptional(),
                string_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                tensor_content: z
                  .string()
                  .meta({
                    description:
                      'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                  })
                  .exactOptional(),
                tensor_shape: z
                  .object({
                    dim: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(TensorShapeProtoDimSchema),
                      )
                      .meta({
                        description:
                          'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                      })
                      .exactOptional(),
                    unknown_rank: z
                      .stringbool()
                      .meta({
                        description:
                          'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                  })
                  .exactOptional(),
                uint32_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .exactOptional(),
                uint64_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                variant_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z
                        .object({
                          metadata: z
                            .string()
                            .meta({ description: 'Portions of the object that are not Tensors.' })
                            .exactOptional(),
                          tensors: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(TensorflowTensorProtoSchema),
                            )
                            .meta({
                              description: 'Tensors contained within objects being serialized.',
                            })
                            .exactOptional(),
                          type_name: z
                            .string()
                            .meta({ description: 'Name of the type of objects being serialized.' })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                        }),
                    ),
                  )
                  .exactOptional(),
                version_number: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({
                    description:
                      'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Protocol buffer representing a tensor.' })
              .exactOptional(),
          })
          .exactOptional(),
        meta: z
          .object({
            metrics: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    key: z.string().exactOptional(),
                    type: MetricTypeSchema.exactOptional(),
                    value: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            puid: z.string().exactOptional(),
            requestPath: z
              .record(z.string(), z.string())
              .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
              .exactOptional(),
            routing: z
              .record(
                z.string(),
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                ),
              )
              .meta({ examples: [{ router1: 1 }] })
              .exactOptional(),
            tags: z
              .record(z.string(), AnyValueSchema)
              .meta({ examples: [{ mytag: 'myvalue' }] })
              .exactOptional(),
          })
          .exactOptional(),
        status: z
          .object({
            code: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            info: z.string().exactOptional(),
            reason: z.string().exactOptional(),
            status: StatusStatusFlagSchema.exactOptional(),
          })
          .exactOptional(),
        strData: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
  response: SeldonMessageSchema,
})

export const getSendFeedbackHandler = defineHandler({
  query: z.object({
    json: z.object({
      request: z
        .object({
          binData: z.string().exactOptional(),
          data: z
            .object({
              names: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              ndarry: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AnyValueSchema),
                )
                .exactOptional(),
              tensor: z
                .object({
                  shape: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        ),
                      ),
                    )
                    .exactOptional(),
                  values: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
              tftensor: z
                .object({
                  bool_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.stringbool()),
                    )
                    .exactOptional(),
                  dcomplex_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                    })
                    .exactOptional(),
                  double_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    )
                    .meta({ description: 'DT_DOUBLE.' })
                    .exactOptional(),
                  dtype: TensorflowDataTypeSchema.exactOptional(),
                  float_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        ),
                      ),
                    )
                    .meta({ description: 'DT_FLOAT.' })
                    .exactOptional(),
                  half_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                    })
                    .exactOptional(),
                  int64_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  int_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        ),
                      ),
                    )
                    .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                    .exactOptional(),
                  resource_handle_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(TensorflowResourceHandleProtoSchema),
                    )
                    .exactOptional(),
                  scomplex_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                    })
                    .exactOptional(),
                  string_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  tensor_content: z
                    .string()
                    .meta({
                      description:
                        'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                    })
                    .exactOptional(),
                  tensor_shape: z
                    .object({
                      dim: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(TensorShapeProtoDimSchema),
                        )
                        .meta({
                          description:
                            'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                        })
                        .exactOptional(),
                      unknown_rank: z
                        .stringbool()
                        .meta({
                          description:
                            'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                    })
                    .exactOptional(),
                  uint32_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.coerce.bigint().pipe(z.int64())),
                    )
                    .exactOptional(),
                  uint64_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  variant_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            metadata: z
                              .string()
                              .meta({ description: 'Portions of the object that are not Tensors.' })
                              .exactOptional(),
                            tensors: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(TensorflowTensorProtoSchema),
                              )
                              .meta({
                                description: 'Tensors contained within objects being serialized.',
                              })
                              .exactOptional(),
                            type_name: z
                              .string()
                              .meta({
                                description: 'Name of the type of objects being serialized.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                          }),
                      ),
                    )
                    .exactOptional(),
                  version_number: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    )
                    .meta({
                      description:
                        'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Protocol buffer representing a tensor.' })
                .exactOptional(),
            })
            .exactOptional(),
          meta: z
            .object({
              metrics: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      key: z.string().exactOptional(),
                      type: MetricTypeSchema.exactOptional(),
                      value: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        )
                        .exactOptional(),
                    }),
                  ),
                )
                .exactOptional(),
              puid: z.string().exactOptional(),
              requestPath: z
                .record(z.string(), z.string())
                .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
                .exactOptional(),
              routing: z
                .record(
                  z.string(),
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                )
                .meta({ examples: [{ router1: 1 }] })
                .exactOptional(),
              tags: z
                .record(z.string(), AnyValueSchema)
                .meta({ examples: [{ mytag: 'myvalue' }] })
                .exactOptional(),
            })
            .exactOptional(),
          status: z
            .object({
              code: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .exactOptional(),
              info: z.string().exactOptional(),
              reason: z.string().exactOptional(),
              status: StatusStatusFlagSchema.exactOptional(),
            })
            .exactOptional(),
          strData: z.string().exactOptional(),
        })
        .exactOptional(),
      response: z
        .object({
          binData: z.string().exactOptional(),
          data: z
            .object({
              names: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              ndarry: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AnyValueSchema),
                )
                .exactOptional(),
              tensor: z
                .object({
                  shape: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        ),
                      ),
                    )
                    .exactOptional(),
                  values: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
              tftensor: z
                .object({
                  bool_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.stringbool()),
                    )
                    .exactOptional(),
                  dcomplex_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                    })
                    .exactOptional(),
                  double_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    )
                    .meta({ description: 'DT_DOUBLE.' })
                    .exactOptional(),
                  dtype: TensorflowDataTypeSchema.exactOptional(),
                  float_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        ),
                      ),
                    )
                    .meta({ description: 'DT_FLOAT.' })
                    .exactOptional(),
                  half_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                    })
                    .exactOptional(),
                  int64_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  int_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        ),
                      ),
                    )
                    .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                    .exactOptional(),
                  resource_handle_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(TensorflowResourceHandleProtoSchema),
                    )
                    .exactOptional(),
                  scomplex_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                    })
                    .exactOptional(),
                  string_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  tensor_content: z
                    .string()
                    .meta({
                      description:
                        'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                    })
                    .exactOptional(),
                  tensor_shape: z
                    .object({
                      dim: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(TensorShapeProtoDimSchema),
                        )
                        .meta({
                          description:
                            'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                        })
                        .exactOptional(),
                      unknown_rank: z
                        .stringbool()
                        .meta({
                          description:
                            'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                    })
                    .exactOptional(),
                  uint32_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.coerce.bigint().pipe(z.int64())),
                    )
                    .exactOptional(),
                  uint64_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  variant_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            metadata: z
                              .string()
                              .meta({ description: 'Portions of the object that are not Tensors.' })
                              .exactOptional(),
                            tensors: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(TensorflowTensorProtoSchema),
                              )
                              .meta({
                                description: 'Tensors contained within objects being serialized.',
                              })
                              .exactOptional(),
                            type_name: z
                              .string()
                              .meta({
                                description: 'Name of the type of objects being serialized.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                          }),
                      ),
                    )
                    .exactOptional(),
                  version_number: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    )
                    .meta({
                      description:
                        'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Protocol buffer representing a tensor.' })
                .exactOptional(),
            })
            .exactOptional(),
          meta: z
            .object({
              metrics: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      key: z.string().exactOptional(),
                      type: MetricTypeSchema.exactOptional(),
                      value: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        )
                        .exactOptional(),
                    }),
                  ),
                )
                .exactOptional(),
              puid: z.string().exactOptional(),
              requestPath: z
                .record(z.string(), z.string())
                .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
                .exactOptional(),
              routing: z
                .record(
                  z.string(),
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                )
                .meta({ examples: [{ router1: 1 }] })
                .exactOptional(),
              tags: z
                .record(z.string(), AnyValueSchema)
                .meta({ examples: [{ mytag: 'myvalue' }] })
                .exactOptional(),
            })
            .exactOptional(),
          status: z
            .object({
              code: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .exactOptional(),
              info: z.string().exactOptional(),
              reason: z.string().exactOptional(),
              status: StatusStatusFlagSchema.exactOptional(),
            })
            .exactOptional(),
          strData: z.string().exactOptional(),
        })
        .exactOptional(),
      reward: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      truth: z
        .object({
          binData: z.string().exactOptional(),
          data: z
            .object({
              names: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              ndarry: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AnyValueSchema),
                )
                .exactOptional(),
              tensor: z
                .object({
                  shape: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        ),
                      ),
                    )
                    .exactOptional(),
                  values: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
              tftensor: z
                .object({
                  bool_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.stringbool()),
                    )
                    .exactOptional(),
                  dcomplex_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                    })
                    .exactOptional(),
                  double_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    )
                    .meta({ description: 'DT_DOUBLE.' })
                    .exactOptional(),
                  dtype: TensorflowDataTypeSchema.exactOptional(),
                  float_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        ),
                      ),
                    )
                    .meta({ description: 'DT_FLOAT.' })
                    .exactOptional(),
                  half_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                    })
                    .exactOptional(),
                  int64_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  int_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        ),
                      ),
                    )
                    .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                    .exactOptional(),
                  resource_handle_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(TensorflowResourceHandleProtoSchema),
                    )
                    .exactOptional(),
                  scomplex_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                    })
                    .exactOptional(),
                  string_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  tensor_content: z
                    .string()
                    .meta({
                      description:
                        'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                    })
                    .exactOptional(),
                  tensor_shape: z
                    .object({
                      dim: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(TensorShapeProtoDimSchema),
                        )
                        .meta({
                          description:
                            'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                        })
                        .exactOptional(),
                      unknown_rank: z
                        .stringbool()
                        .meta({
                          description:
                            'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                    })
                    .exactOptional(),
                  uint32_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.coerce.bigint().pipe(z.int64())),
                    )
                    .exactOptional(),
                  uint64_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  variant_val: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            metadata: z
                              .string()
                              .meta({ description: 'Portions of the object that are not Tensors.' })
                              .exactOptional(),
                            tensors: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(TensorflowTensorProtoSchema),
                              )
                              .meta({
                                description: 'Tensors contained within objects being serialized.',
                              })
                              .exactOptional(),
                            type_name: z
                              .string()
                              .meta({
                                description: 'Name of the type of objects being serialized.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                          }),
                      ),
                    )
                    .exactOptional(),
                  version_number: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    )
                    .meta({
                      description:
                        'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Protocol buffer representing a tensor.' })
                .exactOptional(),
            })
            .exactOptional(),
          meta: z
            .object({
              metrics: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      key: z.string().exactOptional(),
                      type: MetricTypeSchema.exactOptional(),
                      value: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        )
                        .exactOptional(),
                    }),
                  ),
                )
                .exactOptional(),
              puid: z.string().exactOptional(),
              requestPath: z
                .record(z.string(), z.string())
                .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
                .exactOptional(),
              routing: z
                .record(
                  z.string(),
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                )
                .meta({ examples: [{ router1: 1 }] })
                .exactOptional(),
              tags: z
                .record(z.string(), AnyValueSchema)
                .meta({ examples: [{ mytag: 'myvalue' }] })
                .exactOptional(),
            })
            .exactOptional(),
          status: z
            .object({
              code: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .exactOptional(),
              info: z.string().exactOptional(),
              reason: z.string().exactOptional(),
              status: StatusStatusFlagSchema.exactOptional(),
            })
            .exactOptional(),
          strData: z.string().exactOptional(),
        })
        .exactOptional(),
    }),
  }),
  response: SeldonMessageSchema,
})

export const postSendFeedbackHandler = defineHandler({
  form: z.object({
    json: z
      .object({
        request: z
          .object({
            binData: z.string().exactOptional(),
            data: z
              .object({
                names: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                ndarry: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(AnyValueSchema),
                  )
                  .exactOptional(),
                tensor: z
                  .object({
                    shape: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          ),
                        ),
                      )
                      .exactOptional(),
                    values: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        ),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                tftensor: z
                  .object({
                    bool_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.stringbool()),
                      )
                      .exactOptional(),
                    dcomplex_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        ),
                      )
                      .meta({
                        description:
                          'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                      })
                      .exactOptional(),
                    double_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        ),
                      )
                      .meta({ description: 'DT_DOUBLE.' })
                      .exactOptional(),
                    dtype: TensorflowDataTypeSchema.exactOptional(),
                    float_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          ),
                        ),
                      )
                      .meta({ description: 'DT_FLOAT.' })
                      .exactOptional(),
                    half_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          ),
                        ),
                      )
                      .meta({
                        description:
                          "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                      })
                      .exactOptional(),
                    int64_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .exactOptional(),
                    int_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          ),
                        ),
                      )
                      .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                      .exactOptional(),
                    resource_handle_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(TensorflowResourceHandleProtoSchema),
                      )
                      .exactOptional(),
                    scomplex_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          ),
                        ),
                      )
                      .meta({
                        description:
                          'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                      })
                      .exactOptional(),
                    string_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .exactOptional(),
                    tensor_content: z
                      .string()
                      .meta({
                        description:
                          'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                      })
                      .exactOptional(),
                    tensor_shape: z
                      .object({
                        dim: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(TensorShapeProtoDimSchema),
                          )
                          .meta({
                            description:
                              'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                          })
                          .exactOptional(),
                        unknown_rank: z
                          .stringbool()
                          .meta({
                            description:
                              'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                      })
                      .exactOptional(),
                    uint32_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.coerce.bigint().pipe(z.int64())),
                      )
                      .exactOptional(),
                    uint64_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .exactOptional(),
                    variant_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z
                            .object({
                              metadata: z
                                .string()
                                .meta({
                                  description: 'Portions of the object that are not Tensors.',
                                })
                                .exactOptional(),
                              tensors: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(TensorflowTensorProtoSchema),
                                )
                                .meta({
                                  description: 'Tensors contained within objects being serialized.',
                                })
                                .exactOptional(),
                              type_name: z
                                .string()
                                .meta({
                                  description: 'Name of the type of objects being serialized.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                            }),
                        ),
                      )
                      .exactOptional(),
                    version_number: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Protocol buffer representing a tensor.' })
                  .exactOptional(),
              })
              .exactOptional(),
            meta: z
              .object({
                metrics: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        key: z.string().exactOptional(),
                        type: MetricTypeSchema.exactOptional(),
                        value: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
                puid: z.string().exactOptional(),
                requestPath: z
                  .record(z.string(), z.string())
                  .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
                  .exactOptional(),
                routing: z
                  .record(
                    z.string(),
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  )
                  .meta({ examples: [{ router1: 1 }] })
                  .exactOptional(),
                tags: z
                  .record(z.string(), AnyValueSchema)
                  .meta({ examples: [{ mytag: 'myvalue' }] })
                  .exactOptional(),
              })
              .exactOptional(),
            status: z
              .object({
                code: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                info: z.string().exactOptional(),
                reason: z.string().exactOptional(),
                status: StatusStatusFlagSchema.exactOptional(),
              })
              .exactOptional(),
            strData: z.string().exactOptional(),
          })
          .exactOptional(),
        response: z
          .object({
            binData: z.string().exactOptional(),
            data: z
              .object({
                names: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                ndarry: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(AnyValueSchema),
                  )
                  .exactOptional(),
                tensor: z
                  .object({
                    shape: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          ),
                        ),
                      )
                      .exactOptional(),
                    values: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        ),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                tftensor: z
                  .object({
                    bool_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.stringbool()),
                      )
                      .exactOptional(),
                    dcomplex_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        ),
                      )
                      .meta({
                        description:
                          'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                      })
                      .exactOptional(),
                    double_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        ),
                      )
                      .meta({ description: 'DT_DOUBLE.' })
                      .exactOptional(),
                    dtype: TensorflowDataTypeSchema.exactOptional(),
                    float_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          ),
                        ),
                      )
                      .meta({ description: 'DT_FLOAT.' })
                      .exactOptional(),
                    half_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          ),
                        ),
                      )
                      .meta({
                        description:
                          "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                      })
                      .exactOptional(),
                    int64_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .exactOptional(),
                    int_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          ),
                        ),
                      )
                      .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                      .exactOptional(),
                    resource_handle_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(TensorflowResourceHandleProtoSchema),
                      )
                      .exactOptional(),
                    scomplex_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          ),
                        ),
                      )
                      .meta({
                        description:
                          'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                      })
                      .exactOptional(),
                    string_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .exactOptional(),
                    tensor_content: z
                      .string()
                      .meta({
                        description:
                          'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                      })
                      .exactOptional(),
                    tensor_shape: z
                      .object({
                        dim: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(TensorShapeProtoDimSchema),
                          )
                          .meta({
                            description:
                              'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                          })
                          .exactOptional(),
                        unknown_rank: z
                          .stringbool()
                          .meta({
                            description:
                              'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                      })
                      .exactOptional(),
                    uint32_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.coerce.bigint().pipe(z.int64())),
                      )
                      .exactOptional(),
                    uint64_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .exactOptional(),
                    variant_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z
                            .object({
                              metadata: z
                                .string()
                                .meta({
                                  description: 'Portions of the object that are not Tensors.',
                                })
                                .exactOptional(),
                              tensors: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(TensorflowTensorProtoSchema),
                                )
                                .meta({
                                  description: 'Tensors contained within objects being serialized.',
                                })
                                .exactOptional(),
                              type_name: z
                                .string()
                                .meta({
                                  description: 'Name of the type of objects being serialized.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                            }),
                        ),
                      )
                      .exactOptional(),
                    version_number: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Protocol buffer representing a tensor.' })
                  .exactOptional(),
              })
              .exactOptional(),
            meta: z
              .object({
                metrics: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        key: z.string().exactOptional(),
                        type: MetricTypeSchema.exactOptional(),
                        value: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
                puid: z.string().exactOptional(),
                requestPath: z
                  .record(z.string(), z.string())
                  .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
                  .exactOptional(),
                routing: z
                  .record(
                    z.string(),
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  )
                  .meta({ examples: [{ router1: 1 }] })
                  .exactOptional(),
                tags: z
                  .record(z.string(), AnyValueSchema)
                  .meta({ examples: [{ mytag: 'myvalue' }] })
                  .exactOptional(),
              })
              .exactOptional(),
            status: z
              .object({
                code: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                info: z.string().exactOptional(),
                reason: z.string().exactOptional(),
                status: StatusStatusFlagSchema.exactOptional(),
              })
              .exactOptional(),
            strData: z.string().exactOptional(),
          })
          .exactOptional(),
        reward: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        truth: z
          .object({
            binData: z.string().exactOptional(),
            data: z
              .object({
                names: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                ndarry: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(AnyValueSchema),
                  )
                  .exactOptional(),
                tensor: z
                  .object({
                    shape: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          ),
                        ),
                      )
                      .exactOptional(),
                    values: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        ),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                tftensor: z
                  .object({
                    bool_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.stringbool()),
                      )
                      .exactOptional(),
                    dcomplex_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        ),
                      )
                      .meta({
                        description:
                          'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                      })
                      .exactOptional(),
                    double_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        ),
                      )
                      .meta({ description: 'DT_DOUBLE.' })
                      .exactOptional(),
                    dtype: TensorflowDataTypeSchema.exactOptional(),
                    float_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          ),
                        ),
                      )
                      .meta({ description: 'DT_FLOAT.' })
                      .exactOptional(),
                    half_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          ),
                        ),
                      )
                      .meta({
                        description:
                          "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                      })
                      .exactOptional(),
                    int64_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .exactOptional(),
                    int_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          ),
                        ),
                      )
                      .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                      .exactOptional(),
                    resource_handle_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(TensorflowResourceHandleProtoSchema),
                      )
                      .exactOptional(),
                    scomplex_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          ),
                        ),
                      )
                      .meta({
                        description:
                          'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                      })
                      .exactOptional(),
                    string_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .exactOptional(),
                    tensor_content: z
                      .string()
                      .meta({
                        description:
                          'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                      })
                      .exactOptional(),
                    tensor_shape: z
                      .object({
                        dim: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(TensorShapeProtoDimSchema),
                          )
                          .meta({
                            description:
                              'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                          })
                          .exactOptional(),
                        unknown_rank: z
                          .stringbool()
                          .meta({
                            description:
                              'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                      })
                      .exactOptional(),
                    uint32_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.coerce.bigint().pipe(z.int64())),
                      )
                      .exactOptional(),
                    uint64_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .exactOptional(),
                    variant_val: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z
                            .object({
                              metadata: z
                                .string()
                                .meta({
                                  description: 'Portions of the object that are not Tensors.',
                                })
                                .exactOptional(),
                              tensors: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(TensorflowTensorProtoSchema),
                                )
                                .meta({
                                  description: 'Tensors contained within objects being serialized.',
                                })
                                .exactOptional(),
                              type_name: z
                                .string()
                                .meta({
                                  description: 'Name of the type of objects being serialized.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                            }),
                        ),
                      )
                      .exactOptional(),
                    version_number: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Protocol buffer representing a tensor.' })
                  .exactOptional(),
              })
              .exactOptional(),
            meta: z
              .object({
                metrics: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        key: z.string().exactOptional(),
                        type: MetricTypeSchema.exactOptional(),
                        value: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
                puid: z.string().exactOptional(),
                requestPath: z
                  .record(z.string(), z.string())
                  .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
                  .exactOptional(),
                routing: z
                  .record(
                    z.string(),
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  )
                  .meta({ examples: [{ router1: 1 }] })
                  .exactOptional(),
                tags: z
                  .record(z.string(), AnyValueSchema)
                  .meta({ examples: [{ mytag: 'myvalue' }] })
                  .exactOptional(),
              })
              .exactOptional(),
            status: z
              .object({
                code: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                info: z.string().exactOptional(),
                reason: z.string().exactOptional(),
                status: StatusStatusFlagSchema.exactOptional(),
              })
              .exactOptional(),
            strData: z.string().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: SeldonMessageSchema,
})

export const getTransformInputHandler = defineHandler({
  query: z.object({
    json: z.object({
      binData: z.string().exactOptional(),
      data: z
        .object({
          names: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .exactOptional(),
          ndarry: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AnyValueSchema),
            )
            .exactOptional(),
          tensor: z
            .object({
              shape: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  ),
                )
                .exactOptional(),
              values: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                  ),
                )
                .exactOptional(),
            })
            .exactOptional(),
          tftensor: z
            .object({
              bool_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.stringbool()),
                )
                .exactOptional(),
              dcomplex_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                  ),
                )
                .meta({
                  description:
                    'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                })
                .exactOptional(),
              double_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                  ),
                )
                .meta({ description: 'DT_DOUBLE.' })
                .exactOptional(),
              dtype: TensorflowDataTypeSchema.exactOptional(),
              float_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    ),
                  ),
                )
                .meta({ description: 'DT_FLOAT.' })
                .exactOptional(),
              half_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  ),
                )
                .meta({
                  description:
                    "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                })
                .exactOptional(),
              int64_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              int_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  ),
                )
                .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                .exactOptional(),
              resource_handle_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(TensorflowResourceHandleProtoSchema),
                )
                .exactOptional(),
              scomplex_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    ),
                  ),
                )
                .meta({
                  description:
                    'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                })
                .exactOptional(),
              string_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              tensor_content: z
                .string()
                .meta({
                  description:
                    'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                })
                .exactOptional(),
              tensor_shape: z
                .object({
                  dim: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(TensorShapeProtoDimSchema),
                    )
                    .meta({
                      description:
                        'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                    })
                    .exactOptional(),
                  unknown_rank: z
                    .stringbool()
                    .meta({
                      description:
                        'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                })
                .exactOptional(),
              uint32_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.coerce.bigint().pipe(z.int64())),
                )
                .exactOptional(),
              uint64_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              variant_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .object({
                        metadata: z
                          .string()
                          .meta({ description: 'Portions of the object that are not Tensors.' })
                          .exactOptional(),
                        tensors: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(TensorflowTensorProtoSchema),
                          )
                          .meta({
                            description: 'Tensors contained within objects being serialized.',
                          })
                          .exactOptional(),
                        type_name: z
                          .string()
                          .meta({ description: 'Name of the type of objects being serialized.' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                      }),
                  ),
                )
                .exactOptional(),
              version_number: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Protocol buffer representing a tensor.' })
            .exactOptional(),
        })
        .exactOptional(),
      meta: z
        .object({
          metrics: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  key: z.string().exactOptional(),
                  type: MetricTypeSchema.exactOptional(),
                  value: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    )
                    .exactOptional(),
                }),
              ),
            )
            .exactOptional(),
          puid: z.string().exactOptional(),
          requestPath: z
            .record(z.string(), z.string())
            .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
            .exactOptional(),
          routing: z
            .record(
              z.string(),
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            )
            .meta({ examples: [{ router1: 1 }] })
            .exactOptional(),
          tags: z
            .record(z.string(), AnyValueSchema)
            .meta({ examples: [{ mytag: 'myvalue' }] })
            .exactOptional(),
        })
        .exactOptional(),
      status: z
        .object({
          code: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .exactOptional(),
          info: z.string().exactOptional(),
          reason: z.string().exactOptional(),
          status: StatusStatusFlagSchema.exactOptional(),
        })
        .exactOptional(),
      strData: z.string().exactOptional(),
    }),
  }),
  response: SeldonMessageSchema,
})

export const postTransformInputHandler = defineHandler({
  form: z.object({
    json: z
      .object({
        binData: z.string().exactOptional(),
        data: z
          .object({
            names: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .exactOptional(),
            ndarry: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(AnyValueSchema),
              )
              .exactOptional(),
            tensor: z
              .object({
                shape: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      ),
                    ),
                  )
                  .exactOptional(),
                values: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            tftensor: z
              .object({
                bool_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.stringbool()),
                  )
                  .exactOptional(),
                dcomplex_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .meta({
                    description:
                      'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                  })
                  .exactOptional(),
                double_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .meta({ description: 'DT_DOUBLE.' })
                  .exactOptional(),
                dtype: TensorflowDataTypeSchema.exactOptional(),
                float_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      ),
                    ),
                  )
                  .meta({ description: 'DT_FLOAT.' })
                  .exactOptional(),
                half_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      ),
                    ),
                  )
                  .meta({
                    description:
                      "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                  })
                  .exactOptional(),
                int64_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                int_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      ),
                    ),
                  )
                  .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                  .exactOptional(),
                resource_handle_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TensorflowResourceHandleProtoSchema),
                  )
                  .exactOptional(),
                scomplex_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      ),
                    ),
                  )
                  .meta({
                    description:
                      'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                  })
                  .exactOptional(),
                string_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                tensor_content: z
                  .string()
                  .meta({
                    description:
                      'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                  })
                  .exactOptional(),
                tensor_shape: z
                  .object({
                    dim: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(TensorShapeProtoDimSchema),
                      )
                      .meta({
                        description:
                          'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                      })
                      .exactOptional(),
                    unknown_rank: z
                      .stringbool()
                      .meta({
                        description:
                          'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                  })
                  .exactOptional(),
                uint32_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .exactOptional(),
                uint64_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                variant_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z
                        .object({
                          metadata: z
                            .string()
                            .meta({ description: 'Portions of the object that are not Tensors.' })
                            .exactOptional(),
                          tensors: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(TensorflowTensorProtoSchema),
                            )
                            .meta({
                              description: 'Tensors contained within objects being serialized.',
                            })
                            .exactOptional(),
                          type_name: z
                            .string()
                            .meta({ description: 'Name of the type of objects being serialized.' })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                        }),
                    ),
                  )
                  .exactOptional(),
                version_number: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({
                    description:
                      'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Protocol buffer representing a tensor.' })
              .exactOptional(),
          })
          .exactOptional(),
        meta: z
          .object({
            metrics: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    key: z.string().exactOptional(),
                    type: MetricTypeSchema.exactOptional(),
                    value: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            puid: z.string().exactOptional(),
            requestPath: z
              .record(z.string(), z.string())
              .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
              .exactOptional(),
            routing: z
              .record(
                z.string(),
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                ),
              )
              .meta({ examples: [{ router1: 1 }] })
              .exactOptional(),
            tags: z
              .record(z.string(), AnyValueSchema)
              .meta({ examples: [{ mytag: 'myvalue' }] })
              .exactOptional(),
          })
          .exactOptional(),
        status: z
          .object({
            code: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            info: z.string().exactOptional(),
            reason: z.string().exactOptional(),
            status: StatusStatusFlagSchema.exactOptional(),
          })
          .exactOptional(),
        strData: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
  response: SeldonMessageSchema,
})

export const getTransformOutputHandler = defineHandler({
  query: z.object({
    json: z.object({
      binData: z.string().exactOptional(),
      data: z
        .object({
          names: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .exactOptional(),
          ndarry: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AnyValueSchema),
            )
            .exactOptional(),
          tensor: z
            .object({
              shape: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  ),
                )
                .exactOptional(),
              values: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                  ),
                )
                .exactOptional(),
            })
            .exactOptional(),
          tftensor: z
            .object({
              bool_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.stringbool()),
                )
                .exactOptional(),
              dcomplex_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                  ),
                )
                .meta({
                  description:
                    'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                })
                .exactOptional(),
              double_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                  ),
                )
                .meta({ description: 'DT_DOUBLE.' })
                .exactOptional(),
              dtype: TensorflowDataTypeSchema.exactOptional(),
              float_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    ),
                  ),
                )
                .meta({ description: 'DT_FLOAT.' })
                .exactOptional(),
              half_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  ),
                )
                .meta({
                  description:
                    "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                })
                .exactOptional(),
              int64_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              int_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    ),
                  ),
                )
                .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                .exactOptional(),
              resource_handle_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(TensorflowResourceHandleProtoSchema),
                )
                .exactOptional(),
              scomplex_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    ),
                  ),
                )
                .meta({
                  description:
                    'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                })
                .exactOptional(),
              string_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              tensor_content: z
                .string()
                .meta({
                  description:
                    'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                })
                .exactOptional(),
              tensor_shape: z
                .object({
                  dim: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(TensorShapeProtoDimSchema),
                    )
                    .meta({
                      description:
                        'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                    })
                    .exactOptional(),
                  unknown_rank: z
                    .stringbool()
                    .meta({
                      description:
                        'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                })
                .exactOptional(),
              uint32_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.coerce.bigint().pipe(z.int64())),
                )
                .exactOptional(),
              uint64_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              variant_val: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .object({
                        metadata: z
                          .string()
                          .meta({ description: 'Portions of the object that are not Tensors.' })
                          .exactOptional(),
                        tensors: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(TensorflowTensorProtoSchema),
                          )
                          .meta({
                            description: 'Tensors contained within objects being serialized.',
                          })
                          .exactOptional(),
                        type_name: z
                          .string()
                          .meta({ description: 'Name of the type of objects being serialized.' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                      }),
                  ),
                )
                .exactOptional(),
              version_number: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Protocol buffer representing a tensor.' })
            .exactOptional(),
        })
        .exactOptional(),
      meta: z
        .object({
          metrics: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  key: z.string().exactOptional(),
                  type: MetricTypeSchema.exactOptional(),
                  value: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    )
                    .exactOptional(),
                }),
              ),
            )
            .exactOptional(),
          puid: z.string().exactOptional(),
          requestPath: z
            .record(z.string(), z.string())
            .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
            .exactOptional(),
          routing: z
            .record(
              z.string(),
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            )
            .meta({ examples: [{ router1: 1 }] })
            .exactOptional(),
          tags: z
            .record(z.string(), AnyValueSchema)
            .meta({ examples: [{ mytag: 'myvalue' }] })
            .exactOptional(),
        })
        .exactOptional(),
      status: z
        .object({
          code: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .exactOptional(),
          info: z.string().exactOptional(),
          reason: z.string().exactOptional(),
          status: StatusStatusFlagSchema.exactOptional(),
        })
        .exactOptional(),
      strData: z.string().exactOptional(),
    }),
  }),
  response: SeldonMessageSchema,
})

export const postTransformOutputHandler = defineHandler({
  form: z.object({
    json: z
      .object({
        binData: z.string().exactOptional(),
        data: z
          .object({
            names: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .exactOptional(),
            ndarry: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(AnyValueSchema),
              )
              .exactOptional(),
            tensor: z
              .object({
                shape: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      ),
                    ),
                  )
                  .exactOptional(),
                values: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            tftensor: z
              .object({
                bool_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.stringbool()),
                  )
                  .exactOptional(),
                dcomplex_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .meta({
                    description:
                      'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                  })
                  .exactOptional(),
                double_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .meta({ description: 'DT_DOUBLE.' })
                  .exactOptional(),
                dtype: TensorflowDataTypeSchema.exactOptional(),
                float_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      ),
                    ),
                  )
                  .meta({ description: 'DT_FLOAT.' })
                  .exactOptional(),
                half_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      ),
                    ),
                  )
                  .meta({
                    description:
                      "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                  })
                  .exactOptional(),
                int64_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                int_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      ),
                    ),
                  )
                  .meta({ description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' })
                  .exactOptional(),
                resource_handle_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TensorflowResourceHandleProtoSchema),
                  )
                  .exactOptional(),
                scomplex_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      ),
                    ),
                  )
                  .meta({
                    description:
                      'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                  })
                  .exactOptional(),
                string_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                tensor_content: z
                  .string()
                  .meta({
                    description:
                      'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                  })
                  .exactOptional(),
                tensor_shape: z
                  .object({
                    dim: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(TensorShapeProtoDimSchema),
                      )
                      .meta({
                        description:
                          'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                      })
                      .exactOptional(),
                    unknown_rank: z
                      .stringbool()
                      .meta({
                        description:
                          'If true, the number of dimensions in the shape is unknown.\n\nIf true, "dim.size()" must be 0.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                  })
                  .exactOptional(),
                uint32_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .exactOptional(),
                uint64_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                variant_val: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z
                        .object({
                          metadata: z
                            .string()
                            .meta({ description: 'Portions of the object that are not Tensors.' })
                            .exactOptional(),
                          tensors: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(TensorflowTensorProtoSchema),
                            )
                            .meta({
                              description: 'Tensors contained within objects being serialized.',
                            })
                            .exactOptional(),
                          type_name: z
                            .string()
                            .meta({ description: 'Name of the type of objects being serialized.' })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Protocol buffer representing the serialization format of DT_VARIANT tensors.',
                        }),
                    ),
                  )
                  .exactOptional(),
                version_number: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({
                    description:
                      'Version number.\n\nIn version 0, if the "repeated xxx" representations contain only one\nelement, that element is repeated to fill the shape.  This makes it easy\nto represent a constant Tensor with a single value.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Protocol buffer representing a tensor.' })
              .exactOptional(),
          })
          .exactOptional(),
        meta: z
          .object({
            metrics: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    key: z.string().exactOptional(),
                    type: MetricTypeSchema.exactOptional(),
                    value: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            puid: z.string().exactOptional(),
            requestPath: z
              .record(z.string(), z.string())
              .meta({ examples: [{ classifier: 'seldonio/mock_classifier:1.0' }] })
              .exactOptional(),
            routing: z
              .record(
                z.string(),
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                ),
              )
              .meta({ examples: [{ router1: 1 }] })
              .exactOptional(),
            tags: z
              .record(z.string(), AnyValueSchema)
              .meta({ examples: [{ mytag: 'myvalue' }] })
              .exactOptional(),
          })
          .exactOptional(),
        status: z
          .object({
            code: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            info: z.string().exactOptional(),
            reason: z.string().exactOptional(),
            status: StatusStatusFlagSchema.exactOptional(),
          })
          .exactOptional(),
        strData: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
  response: SeldonMessageSchema,
})
