import { Type, type Static } from 'typebox'

export const CreateConfigurationSetResponseSchema = Type.Object(
  {},
  {
    description:
      'An empty object that indicates that the configuration set was successfully created.',
  },
)

export type CreateConfigurationSetResponse = Static<typeof CreateConfigurationSetResponseSchema>

export const TooManyRequestsExceptionSchema = Type.Any()

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = Type.Any()

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any()

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const InternalServiceErrorExceptionSchema = Type.Any()

export type InternalServiceErrorException = Static<typeof InternalServiceErrorExceptionSchema>

export const AlreadyExistsExceptionSchema = Type.Any()

export type AlreadyExistsException = Static<typeof AlreadyExistsExceptionSchema>

export const CreateConfigurationSetEventDestinationResponseSchema = Type.Object(
  {},
  {
    description:
      'An empty object that indicates that the event destination was created successfully.',
  },
)

export type CreateConfigurationSetEventDestinationResponse = Static<
  typeof CreateConfigurationSetEventDestinationResponseSchema
>

export const StringSchema = Type.String()

export type String = Static<typeof StringSchema>

export const CloudWatchLogsDestinationSchema = Type.Object(
  {
    IamRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an Amazon Identity and Access Management (IAM) role that is able to write event data to an Amazon CloudWatch destination.',
        }),
      ]),
    ),
    LogGroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the Amazon CloudWatch Log Group that you want to record events in.',
        }),
      ]),
    ),
  },
  {
    description:
      'An object that contains information about an event destination that sends data to Amazon CloudWatch Logs.',
  },
)

export type CloudWatchLogsDestination = Static<typeof CloudWatchLogsDestinationSchema>

export const BooleanSchema = Type.Boolean()

export type Boolean = Static<typeof BooleanSchema>

export const KinesisFirehoseDestinationSchema = Type.Object(
  {
    DeliveryStreamArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an IAM role that can write data to an Amazon Kinesis Data Firehose stream.',
        }),
      ]),
    ),
    IamRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Kinesis Data Firehose destination that you want to use in the event destination.',
        }),
      ]),
    ),
  },
  {
    description:
      'An object that contains information about an event destination that sends data to Amazon Kinesis Data Firehose.',
  },
)

export type KinesisFirehoseDestination = Static<typeof KinesisFirehoseDestinationSchema>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('INITIATED_CALL'),
    Type.Literal('RINGING'),
    Type.Literal('ANSWERED'),
    Type.Literal('COMPLETED_CALL'),
    Type.Literal('BUSY'),
    Type.Literal('FAILED'),
    Type.Literal('NO_ANSWER'),
  ],
  { description: 'The types of events that are sent to the event destination.' },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventTypesSchema = Type.Array(EventTypeSchema, {
  description:
    'An array of EventDestination objects. Each EventDestination object includes ARNs and other information that define an event destination.',
})

export type EventTypes = Static<typeof EventTypesSchema>

export const SnsDestinationSchema = Type.Object(
  {
    TopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic that you want to publish events to.',
        }),
      ]),
    ),
  },
  {
    description:
      'An object that contains information about an event destination that sends data to Amazon SNS.',
  },
)

export type SnsDestination = Static<typeof SnsDestinationSchema>

export const NotFoundExceptionSchema = Type.Any()

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const DeleteConfigurationSetResponseSchema = Type.Object(
  {},
  {
    description:
      'An empty object that indicates that the configuration set was deleted successfully.',
  },
)

export type DeleteConfigurationSetResponse = Static<typeof DeleteConfigurationSetResponseSchema>

export const DeleteConfigurationSetEventDestinationResponseSchema = Type.Object(
  {},
  {
    description:
      'An empty object that indicates that the event destination was deleted successfully.',
  },
)

export type DeleteConfigurationSetEventDestinationResponse = Static<
  typeof DeleteConfigurationSetEventDestinationResponseSchema
>

export const EventDestinationSchema = Type.Object(
  {
    CloudWatchLogsDestination: Type.Optional(CloudWatchLogsDestinationSchema),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
        }),
      ]),
    ),
    KinesisFirehoseDestination: Type.Optional(KinesisFirehoseDestinationSchema),
    MatchingEventTypes: Type.Optional(EventTypesSchema),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A name that identifies the event destination configuration.' }),
      ]),
    ),
    SnsDestination: Type.Optional(SnsDestinationSchema),
  },
  { description: 'An object that defines an event destination.' },
)

export type EventDestination = Static<typeof EventDestinationSchema>

export const EventDestinationsSchema = Type.Array(EventDestinationSchema, {
  description:
    'An array of EventDestination objects. Each EventDestination object includes ARNs and other information that define an event destination.',
})

export type EventDestinations = Static<typeof EventDestinationsSchema>

export const GetConfigurationSetEventDestinationsResponseSchema = Type.Object(
  { EventDestinations: Type.Optional(EventDestinationsSchema) },
  { description: 'An object that contains information about an event destination.' },
)

export type GetConfigurationSetEventDestinationsResponse = Static<
  typeof GetConfigurationSetEventDestinationsResponseSchema
>

export const WordCharactersWithDelimitersSchema = Type.String()

export type WordCharactersWithDelimiters = Static<typeof WordCharactersWithDelimitersSchema>

export const ConfigurationSetsSchema = Type.Array(WordCharactersWithDelimitersSchema, {
  description:
    'An array that contains all of the configuration sets in your Amazon Pinpoint account in the current AWS Region.',
})

export type ConfigurationSets = Static<typeof ConfigurationSetsSchema>

export const NextTokenStringSchema = Type.String()

export type NextTokenString = Static<typeof NextTokenStringSchema>

export const ListConfigurationSetsResponseSchema = Type.Object(
  {
    ConfigurationSets: Type.Optional(
      Type.Intersect([
        ConfigurationSetsSchema,
        Type.Any({
          description:
            'An object that contains a list of configuration sets for your account in the current region.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({
          description:
            'A token returned from a previous call to ListConfigurationSets to indicate the position in the list of configuration sets.',
        }),
      ]),
    ),
  },
  {
    description:
      'An object that contains information about the configuration sets for your account in the current region.',
  },
)

export type ListConfigurationSetsResponse = Static<typeof ListConfigurationSetsResponseSchema>

export const SendVoiceMessageResponseSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the voice message.' }),
      ]),
    ),
  },
  {
    description:
      'An object that that contains the Message ID of a Voice message that was sent successfully.',
  },
)

export type SendVoiceMessageResponse = Static<typeof SendVoiceMessageResponseSchema>

export const NonEmptyStringSchema = Type.String()

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const CallInstructionsMessageTypeSchema = Type.Object(
  {
    Text: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
        }),
      ]),
    ),
  },
  {
    description:
      'An object that defines a message that contains text formatted using Amazon Pinpoint Voice Instructions markup.',
  },
)

export type CallInstructionsMessageType = Static<typeof CallInstructionsMessageTypeSchema>

export const PlainTextMessageTypeSchema = Type.Object(
  {
    LanguageCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The plain (not SSML-formatted) text to deliver to the recipient.',
        }),
      ]),
    ),
    VoiceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the voice that you want to use to deliver the message. For a complete list of supported voices, see the Amazon Polly Developer Guide.',
        }),
      ]),
    ),
  },
  { description: 'An object that defines a message that contains unformatted text.' },
)

export type PlainTextMessageType = Static<typeof PlainTextMessageTypeSchema>

export const SSMLMessageTypeSchema = Type.Object(
  {
    LanguageCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The SSML-formatted text to deliver to the recipient.' }),
      ]),
    ),
    VoiceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the voice that you want to use to deliver the message. For a complete list of supported voices, see the Amazon Polly Developer Guide.',
        }),
      ]),
    ),
  },
  { description: 'An object that defines a message that contains SSML-formatted text.' },
)

export type SSMLMessageType = Static<typeof SSMLMessageTypeSchema>

export const UpdateConfigurationSetEventDestinationResponseSchema = Type.Object(
  {},
  {
    description:
      'An empty object that indicates that the event destination was updated successfully.',
  },
)

export type UpdateConfigurationSetEventDestinationResponse = Static<
  typeof UpdateConfigurationSetEventDestinationResponseSchema
>

export const String2Schema = Type.String()

export type String2 = Static<typeof String2Schema>

export const EventDestinationDefinitionSchema = Type.Object(
  {
    CloudWatchLogsDestination: Type.Optional(CloudWatchLogsDestinationSchema),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
        }),
      ]),
    ),
    KinesisFirehoseDestination: Type.Optional(KinesisFirehoseDestinationSchema),
    MatchingEventTypes: Type.Optional(EventTypesSchema),
    SnsDestination: Type.Optional(SnsDestinationSchema),
  },
  { description: 'An object that defines a single event destination.' },
)

export type EventDestinationDefinition = Static<typeof EventDestinationDefinitionSchema>

export const CreateConfigurationSetEventDestinationRequestSchema = Type.Object(
  {
    EventDestination: Type.Optional(EventDestinationDefinitionSchema),
    EventDestinationName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'A name that identifies the event destination.' }),
      ]),
    ),
  },
  { description: 'Create a new event destination in a configuration set.' },
)

export type CreateConfigurationSetEventDestinationRequest = Static<
  typeof CreateConfigurationSetEventDestinationRequestSchema
>

export const CreateConfigurationSetRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        WordCharactersWithDelimitersSchema,
        Type.Any({ description: 'The name that you want to give the configuration set.' }),
      ]),
    ),
  },
  { description: 'A request to create a new configuration set.' },
)

export type CreateConfigurationSetRequest = Static<typeof CreateConfigurationSetRequestSchema>

export const DeleteConfigurationSetEventDestinationRequestSchema = Type.Object({})

export type DeleteConfigurationSetEventDestinationRequest = Static<
  typeof DeleteConfigurationSetEventDestinationRequestSchema
>

export const DeleteConfigurationSetRequestSchema = Type.Object({})

export type DeleteConfigurationSetRequest = Static<typeof DeleteConfigurationSetRequestSchema>

export const GetConfigurationSetEventDestinationsRequestSchema = Type.Object({})

export type GetConfigurationSetEventDestinationsRequest = Static<
  typeof GetConfigurationSetEventDestinationsRequestSchema
>

export const ListConfigurationSetsRequestSchema = Type.Object({})

export type ListConfigurationSetsRequest = Static<typeof ListConfigurationSetsRequestSchema>

export const VoiceMessageContentSchema = Type.Object(
  {
    CallInstructionsMessage: Type.Optional(CallInstructionsMessageTypeSchema),
    PlainTextMessage: Type.Optional(PlainTextMessageTypeSchema),
    SSMLMessage: Type.Optional(SSMLMessageTypeSchema),
  },
  {
    description:
      'An object that contains a voice message and information about the recipient that you want to send it to.',
  },
)

export type VoiceMessageContent = Static<typeof VoiceMessageContentSchema>

export const SendVoiceMessageRequestSchema = Type.Object(
  {
    CallerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The phone number that appears on recipients' devices when they receive the message.",
        }),
      ]),
    ),
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        WordCharactersWithDelimitersSchema,
        Type.Any({
          description:
            'The name of the configuration set that you want to use to send the message.',
        }),
      ]),
    ),
    Content: Type.Optional(VoiceMessageContentSchema),
    DestinationPhoneNumber: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The phone number that you want to send the voice message to.' }),
      ]),
    ),
    OriginationPhoneNumber: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
        }),
      ]),
    ),
  },
  { description: 'SendVoiceMessageRequest' },
)

export type SendVoiceMessageRequest = Static<typeof SendVoiceMessageRequestSchema>

export const UpdateConfigurationSetEventDestinationRequestSchema = Type.Object(
  { EventDestination: Type.Optional(EventDestinationDefinitionSchema) },
  { description: 'UpdateConfigurationSetEventDestinationRequest' },
)

export type UpdateConfigurationSetEventDestinationRequest = Static<
  typeof UpdateConfigurationSetEventDestinationRequestSchema
>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
