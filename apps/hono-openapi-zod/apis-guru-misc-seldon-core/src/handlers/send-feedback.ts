import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AnyValueSchema,
  MetricTypeSchema,
  SeldonMessageSchema,
  StatusStatusFlagSchema,
  TensorShapeProtoDimSchema,
  TensorflowDataTypeSchema,
  TensorflowResourceHandleProtoSchema,
  TensorflowTensorProtoSchema,
} from '../components'

export const sendFeedbackHandler = new Hono()
  .get(
    '/send-feedback',
    describeRoute({
      operationId: 'SendFeedback2',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SeldonMessageSchema) } },
          description: 'A successful response.',
        },
      },
      tags: ['Internal'],
    }),
    validator(
      'query',
      z.object({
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
            })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/send-feedback',
    describeRoute({
      operationId: 'SendFeedback',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SeldonMessageSchema) } },
          description: 'A successful response.',
        },
      },
      tags: ['Internal'],
    }),
    validator(
      'form',
      z.object({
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
              })
              .exactOptional(),
            reward: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
