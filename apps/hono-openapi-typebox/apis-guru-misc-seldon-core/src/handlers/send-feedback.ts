import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AnyValueSchema,
  MetricTypeSchema,
  SeldonMessageSchema,
  StatusStatusFlagSchema,
  TensorShapeProtoDimSchema,
  TensorflowDataTypeSchema,
  TensorflowResourceHandleProtoSchema,
  TensorflowVariantTensorDataProtoSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const sendFeedbackHandler = new Hono()
  .get(
    '/send-feedback',
    describeRoute({
      operationId: 'SendFeedback2',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SeldonMessageSchema)) },
          },
          description: 'A successful response.',
        },
      },
      tags: ['Internal'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          json: Type.Object({
            request: Type.Optional(
              Type.Object({
                binData: Type.Optional(Type.String()),
                data: Type.Optional(
                  Type.Object({
                    names: Type.Optional(Type.Array(Type.String())),
                    ndarry: Type.Optional(Type.Array(AnyValueSchema)),
                    tensor: Type.Optional(
                      Type.Object({
                        shape: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                        ),
                        values: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                        ),
                      }),
                    ),
                    tftensor: Type.Optional(
                      Type.Object(
                        {
                          bool_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                          ),
                          dcomplex_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                              },
                            ),
                          ),
                          double_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              { description: 'DT_DOUBLE.' },
                            ),
                          ),
                          dtype: Type.Optional(TensorflowDataTypeSchema),
                          float_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              { description: 'DT_FLOAT.' },
                            ),
                          ),
                          half_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                              },
                            ),
                          ),
                          int64_val: Type.Optional(Type.Array(Type.String())),
                          int_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              { description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' },
                            ),
                          ),
                          resource_handle_val: Type.Optional(
                            Type.Array(TensorflowResourceHandleProtoSchema),
                          ),
                          scomplex_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                              },
                            ),
                          ),
                          string_val: Type.Optional(Type.Array(Type.String())),
                          tensor_content: Type.Optional(
                            Type.String({
                              description:
                                'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                            }),
                          ),
                          tensor_shape: Type.Optional(
                            Type.Object(
                              {
                                dim: Type.Optional(
                                  Type.Array(TensorShapeProtoDimSchema, {
                                    description:
                                      'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                                  }),
                                ),
                                unknown_rank: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                              },
                              {
                                description:
                                  'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                              },
                            ),
                          ),
                          uint32_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          ),
                          uint64_val: Type.Optional(Type.Array(Type.String())),
                          variant_val: Type.Optional(
                            Type.Array(TensorflowVariantTensorDataProtoSchema),
                          ),
                          version_number: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                        },
                        { description: 'Protocol buffer representing a tensor.' },
                      ),
                    ),
                  }),
                ),
                meta: Type.Optional(
                  Type.Object({
                    metrics: Type.Optional(
                      Type.Array(
                        Type.Object({
                          key: Type.Optional(Type.String()),
                          type: Type.Optional(MetricTypeSchema),
                          value: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                        }),
                      ),
                    ),
                    puid: Type.Optional(Type.String()),
                    requestPath: Type.Optional(
                      Type.Record(Type.String(), Type.String(), {
                        examples: [{ classifier: 'seldonio/mock_classifier:1.0' }],
                      }),
                    ),
                    routing: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        { examples: [{ router1: 1 }] },
                      ),
                    ),
                    tags: Type.Optional(
                      Type.Record(Type.String(), AnyValueSchema, {
                        examples: [{ mytag: 'myvalue' }],
                      }),
                    ),
                  }),
                ),
                status: Type.Optional(
                  Type.Object({
                    code: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    info: Type.Optional(Type.String()),
                    reason: Type.Optional(Type.String()),
                    status: Type.Optional(StatusStatusFlagSchema),
                  }),
                ),
                strData: Type.Optional(Type.String()),
              }),
            ),
            response: Type.Optional(
              Type.Object({
                binData: Type.Optional(Type.String()),
                data: Type.Optional(
                  Type.Object({
                    names: Type.Optional(Type.Array(Type.String())),
                    ndarry: Type.Optional(Type.Array(AnyValueSchema)),
                    tensor: Type.Optional(
                      Type.Object({
                        shape: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                        ),
                        values: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                        ),
                      }),
                    ),
                    tftensor: Type.Optional(
                      Type.Object(
                        {
                          bool_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                          ),
                          dcomplex_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                              },
                            ),
                          ),
                          double_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              { description: 'DT_DOUBLE.' },
                            ),
                          ),
                          dtype: Type.Optional(TensorflowDataTypeSchema),
                          float_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              { description: 'DT_FLOAT.' },
                            ),
                          ),
                          half_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                              },
                            ),
                          ),
                          int64_val: Type.Optional(Type.Array(Type.String())),
                          int_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              { description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' },
                            ),
                          ),
                          resource_handle_val: Type.Optional(
                            Type.Array(TensorflowResourceHandleProtoSchema),
                          ),
                          scomplex_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                              },
                            ),
                          ),
                          string_val: Type.Optional(Type.Array(Type.String())),
                          tensor_content: Type.Optional(
                            Type.String({
                              description:
                                'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                            }),
                          ),
                          tensor_shape: Type.Optional(
                            Type.Object(
                              {
                                dim: Type.Optional(
                                  Type.Array(TensorShapeProtoDimSchema, {
                                    description:
                                      'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                                  }),
                                ),
                                unknown_rank: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                              },
                              {
                                description:
                                  'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                              },
                            ),
                          ),
                          uint32_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          ),
                          uint64_val: Type.Optional(Type.Array(Type.String())),
                          variant_val: Type.Optional(
                            Type.Array(TensorflowVariantTensorDataProtoSchema),
                          ),
                          version_number: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                        },
                        { description: 'Protocol buffer representing a tensor.' },
                      ),
                    ),
                  }),
                ),
                meta: Type.Optional(
                  Type.Object({
                    metrics: Type.Optional(
                      Type.Array(
                        Type.Object({
                          key: Type.Optional(Type.String()),
                          type: Type.Optional(MetricTypeSchema),
                          value: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                        }),
                      ),
                    ),
                    puid: Type.Optional(Type.String()),
                    requestPath: Type.Optional(
                      Type.Record(Type.String(), Type.String(), {
                        examples: [{ classifier: 'seldonio/mock_classifier:1.0' }],
                      }),
                    ),
                    routing: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        { examples: [{ router1: 1 }] },
                      ),
                    ),
                    tags: Type.Optional(
                      Type.Record(Type.String(), AnyValueSchema, {
                        examples: [{ mytag: 'myvalue' }],
                      }),
                    ),
                  }),
                ),
                status: Type.Optional(
                  Type.Object({
                    code: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    info: Type.Optional(Type.String()),
                    reason: Type.Optional(Type.String()),
                    status: Type.Optional(StatusStatusFlagSchema),
                  }),
                ),
                strData: Type.Optional(Type.String()),
              }),
            ),
            reward: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            truth: Type.Optional(
              Type.Object({
                binData: Type.Optional(Type.String()),
                data: Type.Optional(
                  Type.Object({
                    names: Type.Optional(Type.Array(Type.String())),
                    ndarry: Type.Optional(Type.Array(AnyValueSchema)),
                    tensor: Type.Optional(
                      Type.Object({
                        shape: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                        ),
                        values: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                        ),
                      }),
                    ),
                    tftensor: Type.Optional(
                      Type.Object(
                        {
                          bool_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                          ),
                          dcomplex_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                              },
                            ),
                          ),
                          double_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              { description: 'DT_DOUBLE.' },
                            ),
                          ),
                          dtype: Type.Optional(TensorflowDataTypeSchema),
                          float_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              { description: 'DT_FLOAT.' },
                            ),
                          ),
                          half_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                              },
                            ),
                          ),
                          int64_val: Type.Optional(Type.Array(Type.String())),
                          int_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              { description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' },
                            ),
                          ),
                          resource_handle_val: Type.Optional(
                            Type.Array(TensorflowResourceHandleProtoSchema),
                          ),
                          scomplex_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                              },
                            ),
                          ),
                          string_val: Type.Optional(Type.Array(Type.String())),
                          tensor_content: Type.Optional(
                            Type.String({
                              description:
                                'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                            }),
                          ),
                          tensor_shape: Type.Optional(
                            Type.Object(
                              {
                                dim: Type.Optional(
                                  Type.Array(TensorShapeProtoDimSchema, {
                                    description:
                                      'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                                  }),
                                ),
                                unknown_rank: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                              },
                              {
                                description:
                                  'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                              },
                            ),
                          ),
                          uint32_val: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          ),
                          uint64_val: Type.Optional(Type.Array(Type.String())),
                          variant_val: Type.Optional(
                            Type.Array(TensorflowVariantTensorDataProtoSchema),
                          ),
                          version_number: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                        },
                        { description: 'Protocol buffer representing a tensor.' },
                      ),
                    ),
                  }),
                ),
                meta: Type.Optional(
                  Type.Object({
                    metrics: Type.Optional(
                      Type.Array(
                        Type.Object({
                          key: Type.Optional(Type.String()),
                          type: Type.Optional(MetricTypeSchema),
                          value: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                        }),
                      ),
                    ),
                    puid: Type.Optional(Type.String()),
                    requestPath: Type.Optional(
                      Type.Record(Type.String(), Type.String(), {
                        examples: [{ classifier: 'seldonio/mock_classifier:1.0' }],
                      }),
                    ),
                    routing: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        { examples: [{ router1: 1 }] },
                      ),
                    ),
                    tags: Type.Optional(
                      Type.Record(Type.String(), AnyValueSchema, {
                        examples: [{ mytag: 'myvalue' }],
                      }),
                    ),
                  }),
                ),
                status: Type.Optional(
                  Type.Object({
                    code: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    info: Type.Optional(Type.String()),
                    reason: Type.Optional(Type.String()),
                    status: Type.Optional(StatusStatusFlagSchema),
                  }),
                ),
                strData: Type.Optional(Type.String()),
              }),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/send-feedback',
    describeRoute({
      operationId: 'SendFeedback',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SeldonMessageSchema)) },
          },
          description: 'A successful response.',
        },
      },
      tags: ['Internal'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          json: Type.Optional(
            Type.Object({
              request: Type.Optional(
                Type.Object({
                  binData: Type.Optional(Type.String()),
                  data: Type.Optional(
                    Type.Object({
                      names: Type.Optional(Type.Array(Type.String())),
                      ndarry: Type.Optional(Type.Array(AnyValueSchema)),
                      tensor: Type.Optional(
                        Type.Object({
                          shape: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          ),
                          values: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          ),
                        }),
                      ),
                      tftensor: Type.Optional(
                        Type.Object(
                          {
                            bool_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                              ),
                            ),
                            dcomplex_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                                },
                              ),
                            ),
                            double_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                { description: 'DT_DOUBLE.' },
                              ),
                            ),
                            dtype: Type.Optional(TensorflowDataTypeSchema),
                            float_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                { description: 'DT_FLOAT.' },
                              ),
                            ),
                            half_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                                },
                              ),
                            ),
                            int64_val: Type.Optional(Type.Array(Type.String())),
                            int_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                { description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' },
                              ),
                            ),
                            resource_handle_val: Type.Optional(
                              Type.Array(TensorflowResourceHandleProtoSchema),
                            ),
                            scomplex_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                                },
                              ),
                            ),
                            string_val: Type.Optional(Type.Array(Type.String())),
                            tensor_content: Type.Optional(
                              Type.String({
                                description:
                                  'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                              }),
                            ),
                            tensor_shape: Type.Optional(
                              Type.Object(
                                {
                                  dim: Type.Optional(
                                    Type.Array(TensorShapeProtoDimSchema, {
                                      description:
                                        'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                                    }),
                                  ),
                                  unknown_rank: Type.Optional(
                                    Codec(
                                      Type.String({
                                        pattern:
                                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                      }),
                                    )
                                      .Decode((value) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                      )
                                      .Encode((value) => (value ? 'true' : 'false')),
                                  ),
                                },
                                {
                                  description:
                                    'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                                },
                              ),
                            ),
                            uint32_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                              ),
                            ),
                            uint64_val: Type.Optional(Type.Array(Type.String())),
                            variant_val: Type.Optional(
                              Type.Array(TensorflowVariantTensorDataProtoSchema),
                            ),
                            version_number: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          },
                          { description: 'Protocol buffer representing a tensor.' },
                        ),
                      ),
                    }),
                  ),
                  meta: Type.Optional(
                    Type.Object({
                      metrics: Type.Optional(
                        Type.Array(
                          Type.Object({
                            key: Type.Optional(Type.String()),
                            type: Type.Optional(MetricTypeSchema),
                            value: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          }),
                        ),
                      ),
                      puid: Type.Optional(Type.String()),
                      requestPath: Type.Optional(
                        Type.Record(Type.String(), Type.String(), {
                          examples: [{ classifier: 'seldonio/mock_classifier:1.0' }],
                        }),
                      ),
                      routing: Type.Optional(
                        Type.Record(
                          Type.String(),
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          { examples: [{ router1: 1 }] },
                        ),
                      ),
                      tags: Type.Optional(
                        Type.Record(Type.String(), AnyValueSchema, {
                          examples: [{ mytag: 'myvalue' }],
                        }),
                      ),
                    }),
                  ),
                  status: Type.Optional(
                    Type.Object({
                      code: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      info: Type.Optional(Type.String()),
                      reason: Type.Optional(Type.String()),
                      status: Type.Optional(StatusStatusFlagSchema),
                    }),
                  ),
                  strData: Type.Optional(Type.String()),
                }),
              ),
              response: Type.Optional(
                Type.Object({
                  binData: Type.Optional(Type.String()),
                  data: Type.Optional(
                    Type.Object({
                      names: Type.Optional(Type.Array(Type.String())),
                      ndarry: Type.Optional(Type.Array(AnyValueSchema)),
                      tensor: Type.Optional(
                        Type.Object({
                          shape: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          ),
                          values: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          ),
                        }),
                      ),
                      tftensor: Type.Optional(
                        Type.Object(
                          {
                            bool_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                              ),
                            ),
                            dcomplex_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                                },
                              ),
                            ),
                            double_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                { description: 'DT_DOUBLE.' },
                              ),
                            ),
                            dtype: Type.Optional(TensorflowDataTypeSchema),
                            float_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                { description: 'DT_FLOAT.' },
                              ),
                            ),
                            half_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                                },
                              ),
                            ),
                            int64_val: Type.Optional(Type.Array(Type.String())),
                            int_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                { description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' },
                              ),
                            ),
                            resource_handle_val: Type.Optional(
                              Type.Array(TensorflowResourceHandleProtoSchema),
                            ),
                            scomplex_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                                },
                              ),
                            ),
                            string_val: Type.Optional(Type.Array(Type.String())),
                            tensor_content: Type.Optional(
                              Type.String({
                                description:
                                  'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                              }),
                            ),
                            tensor_shape: Type.Optional(
                              Type.Object(
                                {
                                  dim: Type.Optional(
                                    Type.Array(TensorShapeProtoDimSchema, {
                                      description:
                                        'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                                    }),
                                  ),
                                  unknown_rank: Type.Optional(
                                    Codec(
                                      Type.String({
                                        pattern:
                                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                      }),
                                    )
                                      .Decode((value) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                      )
                                      .Encode((value) => (value ? 'true' : 'false')),
                                  ),
                                },
                                {
                                  description:
                                    'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                                },
                              ),
                            ),
                            uint32_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                              ),
                            ),
                            uint64_val: Type.Optional(Type.Array(Type.String())),
                            variant_val: Type.Optional(
                              Type.Array(TensorflowVariantTensorDataProtoSchema),
                            ),
                            version_number: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          },
                          { description: 'Protocol buffer representing a tensor.' },
                        ),
                      ),
                    }),
                  ),
                  meta: Type.Optional(
                    Type.Object({
                      metrics: Type.Optional(
                        Type.Array(
                          Type.Object({
                            key: Type.Optional(Type.String()),
                            type: Type.Optional(MetricTypeSchema),
                            value: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          }),
                        ),
                      ),
                      puid: Type.Optional(Type.String()),
                      requestPath: Type.Optional(
                        Type.Record(Type.String(), Type.String(), {
                          examples: [{ classifier: 'seldonio/mock_classifier:1.0' }],
                        }),
                      ),
                      routing: Type.Optional(
                        Type.Record(
                          Type.String(),
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          { examples: [{ router1: 1 }] },
                        ),
                      ),
                      tags: Type.Optional(
                        Type.Record(Type.String(), AnyValueSchema, {
                          examples: [{ mytag: 'myvalue' }],
                        }),
                      ),
                    }),
                  ),
                  status: Type.Optional(
                    Type.Object({
                      code: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      info: Type.Optional(Type.String()),
                      reason: Type.Optional(Type.String()),
                      status: Type.Optional(StatusStatusFlagSchema),
                    }),
                  ),
                  strData: Type.Optional(Type.String()),
                }),
              ),
              reward: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              truth: Type.Optional(
                Type.Object({
                  binData: Type.Optional(Type.String()),
                  data: Type.Optional(
                    Type.Object({
                      names: Type.Optional(Type.Array(Type.String())),
                      ndarry: Type.Optional(Type.Array(AnyValueSchema)),
                      tensor: Type.Optional(
                        Type.Object({
                          shape: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          ),
                          values: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          ),
                        }),
                      ),
                      tftensor: Type.Optional(
                        Type.Object(
                          {
                            bool_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                              ),
                            ),
                            dcomplex_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'DT_COMPLEX128. dcomplex_val(2*i) and dcomplex_val(2*i+1) are real\nand imaginary parts of i-th double precision complex.',
                                },
                              ),
                            ),
                            double_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                { description: 'DT_DOUBLE.' },
                              ),
                            ),
                            dtype: Type.Optional(TensorflowDataTypeSchema),
                            float_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                { description: 'DT_FLOAT.' },
                              ),
                            ),
                            half_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    "DT_HALF, DT_BFLOAT16. Note that since protobuf has no int16 type, we'll\nhave some pointless zero padding for each value here.",
                                },
                              ),
                            ),
                            int64_val: Type.Optional(Type.Array(Type.String())),
                            int_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                { description: 'DT_INT32, DT_INT16, DT_INT8, DT_UINT8.' },
                              ),
                            ),
                            resource_handle_val: Type.Optional(
                              Type.Array(TensorflowResourceHandleProtoSchema),
                            ),
                            scomplex_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'DT_COMPLEX64. scomplex_val(2*i) and scomplex_val(2*i+1) are real\nand imaginary parts of i-th single precision complex.',
                                },
                              ),
                            ),
                            string_val: Type.Optional(Type.Array(Type.String())),
                            tensor_content: Type.Optional(
                              Type.String({
                                description:
                                  'Serialized raw tensor content from either Tensor::AsProtoTensorContent or\nmemcpy in tensorflow::grpc::EncodeTensorToByteBuffer. This representation\ncan be used for all tensor types. The purpose of this representation is to\nreduce serialization overhead during RPC call by avoiding serialization of\nmany repeated small items.',
                              }),
                            ),
                            tensor_shape: Type.Optional(
                              Type.Object(
                                {
                                  dim: Type.Optional(
                                    Type.Array(TensorShapeProtoDimSchema, {
                                      description:
                                        'Dimensions of the tensor, such as {"input", 30}, {"output", 40}\nfor a 30 x 40 2D tensor.  If an entry has size -1, this\ncorresponds to a dimension of unknown size. The names are\noptional.\n\nThe order of entries in "dim" matters: It indicates the layout of the\nvalues in the tensor in-memory representation.\n\nThe first entry in "dim" is the outermost dimension used to layout the\nvalues, the last entry is the innermost dimension.  This matches the\nin-memory layout of RowMajor Eigen tensors.\n\nIf "dim.size()" > 0, "unknown_rank" must be false.',
                                    }),
                                  ),
                                  unknown_rank: Type.Optional(
                                    Codec(
                                      Type.String({
                                        pattern:
                                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                      }),
                                    )
                                      .Decode((value) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                      )
                                      .Encode((value) => (value ? 'true' : 'false')),
                                  ),
                                },
                                {
                                  description:
                                    'Shape of the tensor.  TODO(touts): sort out the 0-rank issues.',
                                },
                              ),
                            ),
                            uint32_val: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                              ),
                            ),
                            uint64_val: Type.Optional(Type.Array(Type.String())),
                            variant_val: Type.Optional(
                              Type.Array(TensorflowVariantTensorDataProtoSchema),
                            ),
                            version_number: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          },
                          { description: 'Protocol buffer representing a tensor.' },
                        ),
                      ),
                    }),
                  ),
                  meta: Type.Optional(
                    Type.Object({
                      metrics: Type.Optional(
                        Type.Array(
                          Type.Object({
                            key: Type.Optional(Type.String()),
                            type: Type.Optional(MetricTypeSchema),
                            value: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          }),
                        ),
                      ),
                      puid: Type.Optional(Type.String()),
                      requestPath: Type.Optional(
                        Type.Record(Type.String(), Type.String(), {
                          examples: [{ classifier: 'seldonio/mock_classifier:1.0' }],
                        }),
                      ),
                      routing: Type.Optional(
                        Type.Record(
                          Type.String(),
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          { examples: [{ router1: 1 }] },
                        ),
                      ),
                      tags: Type.Optional(
                        Type.Record(Type.String(), AnyValueSchema, {
                          examples: [{ mytag: 'myvalue' }],
                        }),
                      ),
                    }),
                  ),
                  status: Type.Optional(
                    Type.Object({
                      code: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      info: Type.Optional(Type.String()),
                      reason: Type.Optional(Type.String()),
                      status: Type.Optional(StatusStatusFlagSchema),
                    }),
                  ),
                  strData: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
