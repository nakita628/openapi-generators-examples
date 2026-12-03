import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const CreateConfigurationSetResponseSchema = Schema.Struct({})
  .annotate({
    description:
      'An empty object that indicates that the configuration set was successfully created.',
  })
  .annotate({ identifier: 'CreateConfigurationSetResponse' })

export type CreateConfigurationSetResponse = Schema.Schema.Type<
  typeof CreateConfigurationSetResponseSchema
>

export const TooManyRequestsExceptionSchema = Schema.Unknown.annotate({
  identifier: 'TooManyRequestsException',
})

export type TooManyRequestsException = Schema.Schema.Type<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = Schema.Unknown.annotate({
  identifier: 'BadRequestException',
})

export type BadRequestException = Schema.Schema.Type<typeof BadRequestExceptionSchema>

export const LimitExceededExceptionSchema = Schema.Unknown.annotate({
  identifier: 'LimitExceededException',
})

export type LimitExceededException = Schema.Schema.Type<typeof LimitExceededExceptionSchema>

export const InternalServiceErrorExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InternalServiceErrorException',
})

export type InternalServiceErrorException = Schema.Schema.Type<
  typeof InternalServiceErrorExceptionSchema
>

export const AlreadyExistsExceptionSchema = Schema.Unknown.annotate({
  identifier: 'AlreadyExistsException',
})

export type AlreadyExistsException = Schema.Schema.Type<typeof AlreadyExistsExceptionSchema>

export const CreateConfigurationSetEventDestinationResponseSchema = Schema.Struct({})
  .annotate({
    description:
      'An empty object that indicates that the event destination was created successfully.',
  })
  .annotate({ identifier: 'CreateConfigurationSetEventDestinationResponse' })

export type CreateConfigurationSetEventDestinationResponse = Schema.Schema.Type<
  typeof CreateConfigurationSetEventDestinationResponseSchema
>

export const StringSchema = Schema.String.annotate({ identifier: 'String' })

export type String = Schema.Schema.Type<typeof StringSchema>

export const CloudWatchLogsDestinationSchema = Schema.Struct({
  IamRoleArn: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Amazon Resource Name (ARN) of an Amazon Identity and Access Management (IAM) role that is able to write event data to an Amazon CloudWatch destination.',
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
  LogGroupArn: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name of the Amazon CloudWatch Log Group that you want to record events in.',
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
  .annotate({
    description:
      'An object that contains information about an event destination that sends data to Amazon CloudWatch Logs.',
  })
  .annotate({ identifier: 'CloudWatchLogsDestination' })

export type CloudWatchLogsDestination = Schema.Schema.Type<typeof CloudWatchLogsDestinationSchema>

export const BooleanSchema = Schema.Boolean.annotate({ identifier: 'Boolean' })

export type Boolean = Schema.Schema.Type<typeof BooleanSchema>

export const KinesisFirehoseDestinationSchema = Schema.Struct({
  DeliveryStreamArn: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Amazon Resource Name (ARN) of an IAM role that can write data to an Amazon Kinesis Data Firehose stream.',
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
  IamRoleArn: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Kinesis Data Firehose destination that you want to use in the event destination.',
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
  .annotate({
    description:
      'An object that contains information about an event destination that sends data to Amazon Kinesis Data Firehose.',
  })
  .annotate({ identifier: 'KinesisFirehoseDestination' })

export type KinesisFirehoseDestination = Schema.Schema.Type<typeof KinesisFirehoseDestinationSchema>

export const EventTypeSchema = Schema.Literals([
  'INITIATED_CALL',
  'RINGING',
  'ANSWERED',
  'COMPLETED_CALL',
  'BUSY',
  'FAILED',
  'NO_ANSWER',
])
  .annotate({ description: 'The types of events that are sent to the event destination.' })
  .annotate({ identifier: 'EventType' })

export type EventType = Schema.Schema.Type<typeof EventTypeSchema>

export const EventTypesSchema = Schema.Array(EventTypeSchema)
  .annotate({
    description:
      'An array of EventDestination objects. Each EventDestination object includes ARNs and other information that define an event destination.',
  })
  .annotate({ identifier: 'EventTypes' })

export type EventTypes = Schema.Schema.Type<typeof EventTypesSchema>

export const SnsDestinationSchema = Schema.Struct({
  TopicArn: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Amazon Resource Name (ARN) of the Amazon SNS topic that you want to publish events to.',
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
  .annotate({
    description:
      'An object that contains information about an event destination that sends data to Amazon SNS.',
  })
  .annotate({ identifier: 'SnsDestination' })

export type SnsDestination = Schema.Schema.Type<typeof SnsDestinationSchema>

export const NotFoundExceptionSchema = Schema.Unknown.annotate({ identifier: 'NotFoundException' })

export type NotFoundException = Schema.Schema.Type<typeof NotFoundExceptionSchema>

export const DeleteConfigurationSetResponseSchema = Schema.Struct({})
  .annotate({
    description:
      'An empty object that indicates that the configuration set was deleted successfully.',
  })
  .annotate({ identifier: 'DeleteConfigurationSetResponse' })

export type DeleteConfigurationSetResponse = Schema.Schema.Type<
  typeof DeleteConfigurationSetResponseSchema
>

export const DeleteConfigurationSetEventDestinationResponseSchema = Schema.Struct({})
  .annotate({
    description:
      'An empty object that indicates that the event destination was deleted successfully.',
  })
  .annotate({ identifier: 'DeleteConfigurationSetEventDestinationResponse' })

export type DeleteConfigurationSetEventDestinationResponse = Schema.Schema.Type<
  typeof DeleteConfigurationSetEventDestinationResponseSchema
>

export const EventDestinationSchema = Schema.Struct({
  CloudWatchLogsDestination: Schema.optionalKey(CloudWatchLogsDestinationSchema),
  Enabled: Schema.optionalKey(
    (() => {
      const M0 = BooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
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
  KinesisFirehoseDestination: Schema.optionalKey(KinesisFirehoseDestinationSchema),
  MatchingEventTypes: Schema.optionalKey(EventTypesSchema),
  Name: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A name that identifies the event destination configuration.',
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
  SnsDestination: Schema.optionalKey(SnsDestinationSchema),
})
  .annotate({ description: 'An object that defines an event destination.' })
  .annotate({ identifier: 'EventDestination' })

export type EventDestination = Schema.Schema.Type<typeof EventDestinationSchema>

export const EventDestinationsSchema = Schema.Array(EventDestinationSchema)
  .annotate({
    description:
      'An array of EventDestination objects. Each EventDestination object includes ARNs and other information that define an event destination.',
  })
  .annotate({ identifier: 'EventDestinations' })

export type EventDestinations = Schema.Schema.Type<typeof EventDestinationsSchema>

export const GetConfigurationSetEventDestinationsResponseSchema = Schema.Struct({
  EventDestinations: Schema.optionalKey(EventDestinationsSchema),
})
  .annotate({ description: 'An object that contains information about an event destination.' })
  .annotate({ identifier: 'GetConfigurationSetEventDestinationsResponse' })

export type GetConfigurationSetEventDestinationsResponse = Schema.Schema.Type<
  typeof GetConfigurationSetEventDestinationsResponseSchema
>

export const WordCharactersWithDelimitersSchema = Schema.String.annotate({
  identifier: 'WordCharactersWithDelimiters',
})

export type WordCharactersWithDelimiters = Schema.Schema.Type<
  typeof WordCharactersWithDelimitersSchema
>

export const ConfigurationSetsSchema = Schema.Array(WordCharactersWithDelimitersSchema)
  .annotate({
    description:
      'An array that contains all of the configuration sets in your Amazon Pinpoint account in the current AWS Region.',
  })
  .annotate({ identifier: 'ConfigurationSets' })

export type ConfigurationSets = Schema.Schema.Type<typeof ConfigurationSetsSchema>

export const NextTokenStringSchema = Schema.String.annotate({ identifier: 'NextTokenString' })

export type NextTokenString = Schema.Schema.Type<typeof NextTokenStringSchema>

export const ListConfigurationSetsResponseSchema = Schema.Struct({
  ConfigurationSets: Schema.optionalKey(
    (() => {
      const M0 = ConfigurationSetsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'An object that contains a list of configuration sets for your account in the current region.',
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
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A token returned from a previous call to ListConfigurationSets to indicate the position in the list of configuration sets.',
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
  .annotate({
    description:
      'An object that contains information about the configuration sets for your account in the current region.',
  })
  .annotate({ identifier: 'ListConfigurationSetsResponse' })

export type ListConfigurationSetsResponse = Schema.Schema.Type<
  typeof ListConfigurationSetsResponseSchema
>

export const SendVoiceMessageResponseSchema = Schema.Struct({
  MessageId: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A unique identifier for the voice message.',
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
  .annotate({
    description:
      'An object that that contains the Message ID of a Voice message that was sent successfully.',
  })
  .annotate({ identifier: 'SendVoiceMessageResponse' })

export type SendVoiceMessageResponse = Schema.Schema.Type<typeof SendVoiceMessageResponseSchema>

export const NonEmptyStringSchema = Schema.String.annotate({ identifier: 'NonEmptyString' })

export type NonEmptyString = Schema.Schema.Type<typeof NonEmptyStringSchema>

export const CallInstructionsMessageTypeSchema = Schema.Struct({
  Text: Schema.optionalKey(
    (() => {
      const M0 = NonEmptyStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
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
  .annotate({
    description:
      'An object that defines a message that contains text formatted using Amazon Pinpoint Voice Instructions markup.',
  })
  .annotate({ identifier: 'CallInstructionsMessageType' })

export type CallInstructionsMessageType = Schema.Schema.Type<
  typeof CallInstructionsMessageTypeSchema
>

export const PlainTextMessageTypeSchema = Schema.Struct({
  LanguageCode: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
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
  Text: Schema.optionalKey(
    (() => {
      const M0 = NonEmptyStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The plain (not SSML-formatted) text to deliver to the recipient.',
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
  VoiceId: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name of the voice that you want to use to deliver the message. For a complete list of supported voices, see the Amazon Polly Developer Guide.',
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
  .annotate({ description: 'An object that defines a message that contains unformatted text.' })
  .annotate({ identifier: 'PlainTextMessageType' })

export type PlainTextMessageType = Schema.Schema.Type<typeof PlainTextMessageTypeSchema>

export const SSMLMessageTypeSchema = Schema.Struct({
  LanguageCode: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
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
  Text: Schema.optionalKey(
    (() => {
      const M0 = NonEmptyStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The SSML-formatted text to deliver to the recipient.',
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
  VoiceId: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name of the voice that you want to use to deliver the message. For a complete list of supported voices, see the Amazon Polly Developer Guide.',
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
  .annotate({ description: 'An object that defines a message that contains SSML-formatted text.' })
  .annotate({ identifier: 'SSMLMessageType' })

export type SSMLMessageType = Schema.Schema.Type<typeof SSMLMessageTypeSchema>

export const UpdateConfigurationSetEventDestinationResponseSchema = Schema.Struct({})
  .annotate({
    description:
      'An empty object that indicates that the event destination was updated successfully.',
  })
  .annotate({ identifier: 'UpdateConfigurationSetEventDestinationResponse' })

export type UpdateConfigurationSetEventDestinationResponse = Schema.Schema.Type<
  typeof UpdateConfigurationSetEventDestinationResponseSchema
>

export const String2Schema = Schema.String.annotate({ identifier: '__string' })

export type String2 = Schema.Schema.Type<typeof String2Schema>

export const EventDestinationDefinitionSchema = Schema.Struct({
  CloudWatchLogsDestination: Schema.optionalKey(CloudWatchLogsDestinationSchema),
  Enabled: Schema.optionalKey(
    (() => {
      const M0 = BooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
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
  KinesisFirehoseDestination: Schema.optionalKey(KinesisFirehoseDestinationSchema),
  MatchingEventTypes: Schema.optionalKey(EventTypesSchema),
  SnsDestination: Schema.optionalKey(SnsDestinationSchema),
})
  .annotate({ description: 'An object that defines a single event destination.' })
  .annotate({ identifier: 'EventDestinationDefinition' })

export type EventDestinationDefinition = Schema.Schema.Type<typeof EventDestinationDefinitionSchema>

export const CreateConfigurationSetEventDestinationRequestSchema = Schema.Struct({
  EventDestination: Schema.optionalKey(EventDestinationDefinitionSchema),
  EventDestinationName: Schema.optionalKey(
    (() => {
      const M0 = NonEmptyStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A name that identifies the event destination.',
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
  .annotate({ description: 'Create a new event destination in a configuration set.' })
  .annotate({ identifier: 'CreateConfigurationSetEventDestinationRequest' })

export type CreateConfigurationSetEventDestinationRequest = Schema.Schema.Type<
  typeof CreateConfigurationSetEventDestinationRequestSchema
>

export const CreateConfigurationSetRequestSchema = Schema.Struct({
  ConfigurationSetName: Schema.optionalKey(
    (() => {
      const M0 = WordCharactersWithDelimitersSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name that you want to give the configuration set.',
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
  .annotate({ description: 'A request to create a new configuration set.' })
  .annotate({ identifier: 'CreateConfigurationSetRequest' })

export type CreateConfigurationSetRequest = Schema.Schema.Type<
  typeof CreateConfigurationSetRequestSchema
>

export const DeleteConfigurationSetEventDestinationRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteConfigurationSetEventDestinationRequest',
})

export type DeleteConfigurationSetEventDestinationRequest = Schema.Schema.Type<
  typeof DeleteConfigurationSetEventDestinationRequestSchema
>

export const DeleteConfigurationSetRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteConfigurationSetRequest',
})

export type DeleteConfigurationSetRequest = Schema.Schema.Type<
  typeof DeleteConfigurationSetRequestSchema
>

export const GetConfigurationSetEventDestinationsRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetConfigurationSetEventDestinationsRequest',
})

export type GetConfigurationSetEventDestinationsRequest = Schema.Schema.Type<
  typeof GetConfigurationSetEventDestinationsRequestSchema
>

export const ListConfigurationSetsRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListConfigurationSetsRequest',
})

export type ListConfigurationSetsRequest = Schema.Schema.Type<
  typeof ListConfigurationSetsRequestSchema
>

export const VoiceMessageContentSchema = Schema.Struct({
  CallInstructionsMessage: Schema.optionalKey(CallInstructionsMessageTypeSchema),
  PlainTextMessage: Schema.optionalKey(PlainTextMessageTypeSchema),
  SSMLMessage: Schema.optionalKey(SSMLMessageTypeSchema),
})
  .annotate({
    description:
      'An object that contains a voice message and information about the recipient that you want to send it to.',
  })
  .annotate({ identifier: 'VoiceMessageContent' })

export type VoiceMessageContent = Schema.Schema.Type<typeof VoiceMessageContentSchema>

export const SendVoiceMessageRequestSchema = Schema.Struct({
  CallerId: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The phone number that appears on recipients' devices when they receive the message.",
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
  ConfigurationSetName: Schema.optionalKey(
    (() => {
      const M0 = WordCharactersWithDelimitersSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the configuration set that you want to use to send the message.',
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
  Content: Schema.optionalKey(VoiceMessageContentSchema),
  DestinationPhoneNumber: Schema.optionalKey(
    (() => {
      const M0 = NonEmptyStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The phone number that you want to send the voice message to.',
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
  OriginationPhoneNumber: Schema.optionalKey(
    (() => {
      const M0 = NonEmptyStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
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
  .annotate({ description: 'SendVoiceMessageRequest' })
  .annotate({ identifier: 'SendVoiceMessageRequest' })

export type SendVoiceMessageRequest = Schema.Schema.Type<typeof SendVoiceMessageRequestSchema>

export const UpdateConfigurationSetEventDestinationRequestSchema = Schema.Struct({
  EventDestination: Schema.optionalKey(EventDestinationDefinitionSchema),
})
  .annotate({ description: 'UpdateConfigurationSetEventDestinationRequest' })
  .annotate({ identifier: 'UpdateConfigurationSetEventDestinationRequest' })

export type UpdateConfigurationSetEventDestinationRequest = Schema.Schema.Type<
  typeof UpdateConfigurationSetEventDestinationRequestSchema
>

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
