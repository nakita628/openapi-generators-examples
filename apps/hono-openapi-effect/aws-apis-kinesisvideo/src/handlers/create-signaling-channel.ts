import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  CreateSignalingChannelOutputSchema,
  MessageTtlSecondsSchema,
  TagSchema,
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  AccountChannelLimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  TagsPerResourceExceededLimitExceptionSchema,
} from '../components'

export const createSignalingChannelHandler = new Hono().post(
  '/createSignalingChannel',
  describeRoute({
    operationId: 'CreateSignalingChannel',
    description:
      '<p>Creates a signaling channel. </p> <p> <code>CreateSignalingChannel</code> is an asynchronous operation.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateSignalingChannelOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ClientLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClientLimitExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'AccountChannelLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccountChannelLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'TagsPerResourceExceededLimitException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(TagsPerResourceExceededLimitExceptionSchema),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        ChannelName: Schema.String.check(
          Schema.isPattern(/[a-zA-Z0-9_.-]+/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({
          description:
            'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
        }),
        ChannelType: Schema.optionalKey(
          Schema.Literals(['SINGLE_MASTER', 'FULL_MESH']).annotate({
            description:
              'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
          }),
        ),
        SingleMasterConfiguration: Schema.optionalKey(
          Schema.Struct({
            MessageTtlSeconds: Schema.optionalKey(
              (() => {
                const M0 = MessageTtlSecondsSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The period of time a signaling channel retains undelivered messages before they are discarded.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
          }),
        ),
        Tags: Schema.optionalKey(
          Schema.Array(TagSchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(50))
            .annotate({
              description:
                'A set of tags (key-value pairs) that you want to associate with this channel.',
            }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
