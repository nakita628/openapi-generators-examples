import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const JsonDocumentSchema = Schema.String.annotate({ identifier: 'JsonDocument' })

export type JsonDocument = Schema.Schema.Type<typeof JsonDocumentSchema>

export const DeleteThingShadowResponseSchema = Schema.Struct({
  payload: (() => {
    const M0 = JsonDocumentSchema
    const M1 = Schema.Unknown.annotate({ description: 'The state information, in JSON format.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})
  .annotate({ description: 'The output from the DeleteThingShadow operation.' })
  .annotate({ identifier: 'DeleteThingShadowResponse' })

export type DeleteThingShadowResponse = Schema.Schema.Type<typeof DeleteThingShadowResponseSchema>

export const ResourceNotFoundExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = Schema.Schema.Type<typeof ResourceNotFoundExceptionSchema>

export const InvalidRequestExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InvalidRequestException',
})

export type InvalidRequestException = Schema.Schema.Type<typeof InvalidRequestExceptionSchema>

export const ThrottlingExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ThrottlingException',
})

export type ThrottlingException = Schema.Schema.Type<typeof ThrottlingExceptionSchema>

export const UnauthorizedExceptionSchema = Schema.Unknown.annotate({
  identifier: 'UnauthorizedException',
})

export type UnauthorizedException = Schema.Schema.Type<typeof UnauthorizedExceptionSchema>

export const ServiceUnavailableExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ServiceUnavailableException',
})

export type ServiceUnavailableException = Schema.Schema.Type<
  typeof ServiceUnavailableExceptionSchema
>

export const InternalFailureExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InternalFailureException',
})

export type InternalFailureException = Schema.Schema.Type<typeof InternalFailureExceptionSchema>

export const MethodNotAllowedExceptionSchema = Schema.Unknown.annotate({
  identifier: 'MethodNotAllowedException',
})

export type MethodNotAllowedException = Schema.Schema.Type<typeof MethodNotAllowedExceptionSchema>

export const UnsupportedDocumentEncodingExceptionSchema = Schema.Unknown.annotate({
  identifier: 'UnsupportedDocumentEncodingException',
})

export type UnsupportedDocumentEncodingException = Schema.Schema.Type<
  typeof UnsupportedDocumentEncodingExceptionSchema
>

export const TopicSchema = Schema.String.annotate({ identifier: 'Topic' })

export type Topic = Schema.Schema.Type<typeof TopicSchema>

export const PayloadSchema = Schema.String.annotate({ identifier: 'Payload' })

export type Payload = Schema.Schema.Type<typeof PayloadSchema>

export const QosSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1),
).annotate({ identifier: 'Qos' })

export type Qos = Schema.Schema.Type<typeof QosSchema>

export const TimestampSchema = Schema.Number.check(Schema.isInt()).annotate({
  identifier: 'Timestamp',
})

export type Timestamp = Schema.Schema.Type<typeof TimestampSchema>

export const UserPropertiesBlobSchema = Schema.String.annotate({ identifier: 'UserPropertiesBlob' })

export type UserPropertiesBlob = Schema.Schema.Type<typeof UserPropertiesBlobSchema>

export const GetRetainedMessageResponseSchema = Schema.Struct({
  topic: Schema.optionalKey(
    (() => {
      const M0 = TopicSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The topic name to which the retained message was published.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  payload: Schema.optionalKey(
    (() => {
      const M0 = PayloadSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Base64-encoded message payload of the retained message body.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  qos: Schema.optionalKey(
    (() => {
      const M0 = QosSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The quality of service (QoS) level used to publish the retained message.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  lastModifiedTime: Schema.optionalKey(
    (() => {
      const M0 = TimestampSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  userProperties: Schema.optionalKey(
    (() => {
      const M0 = UserPropertiesBlobSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>A base64-encoded JSON string that includes an array of JSON objects, or null if the retained message doesn\'t include any user properties.</p> <p>The following example <code>userProperties</code> parameter is a JSON string that represents two user properties. Note that it will be base64-encoded:</p> <p> <code>[{"deviceName": "alpha"}, {"deviceCnt": "45"}]</code> </p>',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})
  .annotate({ description: 'The output from the GetRetainedMessage operation.' })
  .annotate({ identifier: 'GetRetainedMessageResponse' })

export type GetRetainedMessageResponse = Schema.Schema.Type<typeof GetRetainedMessageResponseSchema>

export const GetThingShadowResponseSchema = Schema.Struct({
  payload: Schema.optionalKey(
    (() => {
      const M0 = JsonDocumentSchema
      const M1 = Schema.Unknown.annotate({ description: 'The state information, in JSON format.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})
  .annotate({ description: 'The output from the GetThingShadow operation.' })
  .annotate({ identifier: 'GetThingShadowResponse' })

export type GetThingShadowResponse = Schema.Schema.Type<typeof GetThingShadowResponseSchema>

export const ShadowNameSchema = Schema.String.check(
  Schema.isPattern(/[a-zA-Z0-9:_-]+/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({ identifier: 'ShadowName' })

export type ShadowName = Schema.Schema.Type<typeof ShadowNameSchema>

export const NamedShadowListSchema = Schema.Array(ShadowNameSchema).annotate({
  identifier: 'NamedShadowList',
})

export type NamedShadowList = Schema.Schema.Type<typeof NamedShadowListSchema>

export const NextTokenSchema = Schema.String.annotate({ identifier: 'NextToken' })

export type NextToken = Schema.Schema.Type<typeof NextTokenSchema>

export const ListNamedShadowsForThingResponseSchema = Schema.Struct({
  results: Schema.optionalKey(
    (() => {
      const M0 = NamedShadowListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The list of shadows for the specified thing.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  timestamp: Schema.optionalKey(
    (() => {
      const M0 = TimestampSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Epoch date and time the response was generated by IoT.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ identifier: 'ListNamedShadowsForThingResponse' })

export type ListNamedShadowsForThingResponse = Schema.Schema.Type<
  typeof ListNamedShadowsForThingResponseSchema
>

export const PayloadSizeSchema = Schema.Number.check(Schema.isInt()).annotate({
  identifier: 'PayloadSize',
})

export type PayloadSize = Schema.Schema.Type<typeof PayloadSizeSchema>

export const RetainedMessageSummarySchema = Schema.Struct({
  topic: Schema.optionalKey(
    (() => {
      const M0 = TopicSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The topic name to which the retained message was published.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  payloadSize: Schema.optionalKey(
    (() => {
      const M0 = PayloadSizeSchema
      const M1 = Schema.Unknown.annotate({
        description: "The size of the retained message's payload in bytes.",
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  qos: Schema.optionalKey(
    (() => {
      const M0 = QosSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The quality of service (QoS) level used to publish the retained message.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  lastModifiedTime: Schema.optionalKey(
    (() => {
      const M0 = TimestampSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})
  .annotate({ description: 'Information about a single retained message.' })
  .annotate({ identifier: 'RetainedMessageSummary' })

export type RetainedMessageSummary = Schema.Schema.Type<typeof RetainedMessageSummarySchema>

export const RetainedMessageListSchema = Schema.Array(RetainedMessageSummarySchema).annotate({
  identifier: 'RetainedMessageList',
})

export type RetainedMessageList = Schema.Schema.Type<typeof RetainedMessageListSchema>

export const ListRetainedMessagesResponseSchema = Schema.Struct({
  retainedTopics: Schema.optionalKey(
    (() => {
      const M0 = RetainedMessageListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "A summary list the account's retained messages. The information returned doesn't include the message payloads of the retained messages.",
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token for the next set of results, or null if there are no additional results.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ identifier: 'ListRetainedMessagesResponse' })

export type ListRetainedMessagesResponse = Schema.Schema.Type<
  typeof ListRetainedMessagesResponseSchema
>

export const UpdateThingShadowResponseSchema = Schema.Struct({
  payload: Schema.optionalKey(
    (() => {
      const M0 = JsonDocumentSchema
      const M1 = Schema.Unknown.annotate({ description: 'The state information, in JSON format.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})
  .annotate({ description: 'The output from the UpdateThingShadow operation.' })
  .annotate({ identifier: 'UpdateThingShadowResponse' })

export type UpdateThingShadowResponse = Schema.Schema.Type<typeof UpdateThingShadowResponseSchema>

export const ConflictExceptionSchema = Schema.Unknown.annotate({ identifier: 'ConflictException' })

export type ConflictException = Schema.Schema.Type<typeof ConflictExceptionSchema>

export const RequestEntityTooLargeExceptionSchema = Schema.Unknown.annotate({
  identifier: 'RequestEntityTooLargeException',
})

export type RequestEntityTooLargeException = Schema.Schema.Type<
  typeof RequestEntityTooLargeExceptionSchema
>

export const ContentTypeSchema = Schema.String.annotate({ identifier: 'ContentType' })

export type ContentType = Schema.Schema.Type<typeof ContentTypeSchema>

export const CorrelationDataSchema = Schema.String.annotate({ identifier: 'CorrelationData' })

export type CorrelationData = Schema.Schema.Type<typeof CorrelationDataSchema>

export const ThingNameSchema = Schema.String.check(
  Schema.isPattern(/[a-zA-Z0-9:_-]+/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'ThingName' })

export type ThingName = Schema.Schema.Type<typeof ThingNameSchema>

export const DeleteThingShadowRequestSchema = Schema.Struct({})
  .annotate({ description: 'The input for the DeleteThingShadow operation.' })
  .annotate({ identifier: 'DeleteThingShadowRequest' })

export type DeleteThingShadowRequest = Schema.Schema.Type<typeof DeleteThingShadowRequestSchema>

export const GetRetainedMessageRequestSchema = Schema.Struct({})
  .annotate({ description: 'The input for the GetRetainedMessage operation.' })
  .annotate({ identifier: 'GetRetainedMessageRequest' })

export type GetRetainedMessageRequest = Schema.Schema.Type<typeof GetRetainedMessageRequestSchema>

export const GetThingShadowRequestSchema = Schema.Struct({})
  .annotate({ description: 'The input for the GetThingShadow operation.' })
  .annotate({ identifier: 'GetThingShadowRequest' })

export type GetThingShadowRequest = Schema.Schema.Type<typeof GetThingShadowRequestSchema>

export const PageSizeSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
).annotate({ identifier: 'PageSize' })

export type PageSize = Schema.Schema.Type<typeof PageSizeSchema>

export const ListNamedShadowsForThingRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListNamedShadowsForThingRequest',
})

export type ListNamedShadowsForThingRequest = Schema.Schema.Type<
  typeof ListNamedShadowsForThingRequestSchema
>

export const MaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(200),
).annotate({ identifier: 'MaxResults' })

export type MaxResults = Schema.Schema.Type<typeof MaxResultsSchema>

export const ListRetainedMessagesRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListRetainedMessagesRequest',
})

export type ListRetainedMessagesRequest = Schema.Schema.Type<
  typeof ListRetainedMessagesRequestSchema
>

export const MessageExpirySchema = Schema.Number.check(Schema.isInt()).annotate({
  identifier: 'MessageExpiry',
})

export type MessageExpiry = Schema.Schema.Type<typeof MessageExpirySchema>

export const PayloadFormatIndicatorSchema = Schema.Literals([
  'UNSPECIFIED_BYTES',
  'UTF8_DATA',
]).annotate({ identifier: 'PayloadFormatIndicator' })

export type PayloadFormatIndicator = Schema.Schema.Type<typeof PayloadFormatIndicatorSchema>

export const RetainSchema = Schema.Boolean.annotate({ identifier: 'Retain' })

export type Retain = Schema.Schema.Type<typeof RetainSchema>

export const UserPropertiesSchema = Schema.String.annotate({ identifier: 'UserProperties' })

export type UserProperties = Schema.Schema.Type<typeof UserPropertiesSchema>

export const ResponseTopicSchema = Schema.String.annotate({ identifier: 'ResponseTopic' })

export type ResponseTopic = Schema.Schema.Type<typeof ResponseTopicSchema>

export const PublishRequestSchema = Schema.Struct({
  payload: Schema.optionalKey(
    (() => {
      const M0 = PayloadSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})
  .annotate({ description: 'The input for the Publish operation.' })
  .annotate({ identifier: 'PublishRequest' })

export type PublishRequest = Schema.Schema.Type<typeof PublishRequestSchema>

export const UpdateThingShadowRequestSchema = Schema.Struct({
  payload: (() => {
    const M0 = JsonDocumentSchema
    const M1 = Schema.Unknown.annotate({ description: 'The state information, in JSON format.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})
  .annotate({ description: 'The input for the UpdateThingShadow operation.' })
  .annotate({ identifier: 'UpdateThingShadowRequest' })

export type UpdateThingShadowRequest = Schema.Schema.Type<typeof UpdateThingShadowRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzDateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzAlgorithmParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzCredentialParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSecurityTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignatureParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignedHeadersParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
