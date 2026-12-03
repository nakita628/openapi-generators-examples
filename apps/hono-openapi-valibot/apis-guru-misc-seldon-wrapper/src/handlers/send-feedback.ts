import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          }),
        ),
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
      v.partial(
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
