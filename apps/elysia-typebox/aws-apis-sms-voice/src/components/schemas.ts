import { t } from 'elysia'

export const CreateConfigurationSetResponseSchema = t.Object(
  {},
  {
    description:
      'An empty object that indicates that the configuration set was successfully created.',
  },
)

export const TooManyRequestsExceptionSchema = t.Unknown()

export const BadRequestExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const InternalServiceErrorExceptionSchema = t.Unknown()

export const AlreadyExistsExceptionSchema = t.Unknown()

export const CreateConfigurationSetEventDestinationResponseSchema = t.Object(
  {},
  {
    description:
      'An empty object that indicates that the event destination was created successfully.',
  },
)

export const StringSchema = t.String()

export const CloudWatchLogsDestinationSchema = t.Object(
  {
    IamRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains information about an event destination that sends data to Amazon CloudWatch Logs.',
  },
)

export const BooleanSchema = t.Boolean()

export const KinesisFirehoseDestinationSchema = t.Object(
  {
    DeliveryStreamArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains information about an event destination that sends data to Amazon Kinesis Data Firehose.',
  },
)

export const EventTypeSchema = t.UnionEnum(
  ['INITIATED_CALL', 'RINGING', 'ANSWERED', 'COMPLETED_CALL', 'BUSY', 'FAILED', 'NO_ANSWER'],
  {
    description: 'The types of events that are sent to the event destination.',
    default: undefined,
  },
)

export const EventTypesSchema = t.Array(EventTypeSchema, {
  description:
    'An array of EventDestination objects. Each EventDestination object includes ARNs and other information that define an event destination.',
})

export const SnsDestinationSchema = t.Object(
  { TopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'An object that contains information about an event destination that sends data to Amazon SNS.',
  },
)

export const NotFoundExceptionSchema = t.Unknown()

export const DeleteConfigurationSetResponseSchema = t.Object(
  {},
  {
    description:
      'An empty object that indicates that the configuration set was deleted successfully.',
  },
)

export const DeleteConfigurationSetEventDestinationResponseSchema = t.Object(
  {},
  {
    description:
      'An empty object that indicates that the event destination was deleted successfully.',
  },
)

export const EventDestinationSchema = t.Object(
  {
    CloudWatchLogsDestination: t.Optional(CloudWatchLogsDestinationSchema),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KinesisFirehoseDestination: t.Optional(KinesisFirehoseDestinationSchema),
    MatchingEventTypes: t.Optional(EventTypesSchema),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnsDestination: t.Optional(SnsDestinationSchema),
  },
  { description: 'An object that defines an event destination.' },
)

export const EventDestinationsSchema = t.Array(EventDestinationSchema, {
  description:
    'An array of EventDestination objects. Each EventDestination object includes ARNs and other information that define an event destination.',
})

export const GetConfigurationSetEventDestinationsResponseSchema = t.Object(
  { EventDestinations: t.Optional(EventDestinationsSchema) },
  { description: 'An object that contains information about an event destination.' },
)

export const WordCharactersWithDelimitersSchema = t.String()

export const ConfigurationSetsSchema = t.Array(WordCharactersWithDelimitersSchema, {
  description:
    'An array that contains all of the configuration sets in your Amazon Pinpoint account in the current AWS Region.',
})

export const NextTokenStringSchema = t.String()

export const ListConfigurationSetsResponseSchema = t.Object(
  {
    ConfigurationSets: t.Optional(t.Intersect([ConfigurationSetsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains information about the configuration sets for your account in the current region.',
  },
)

export const SendVoiceMessageResponseSchema = t.Object(
  { MessageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'An object that that contains the Message ID of a Voice message that was sent successfully.',
  },
)

export const NonEmptyStringSchema = t.String()

export const CallInstructionsMessageTypeSchema = t.Object(
  { Text: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      'An object that defines a message that contains text formatted using Amazon Pinpoint Voice Instructions markup.',
  },
)

export const PlainTextMessageTypeSchema = t.Object(
  {
    LanguageCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VoiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An object that defines a message that contains unformatted text.' },
)

export const SSMLMessageTypeSchema = t.Object(
  {
    LanguageCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VoiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An object that defines a message that contains SSML-formatted text.' },
)

export const UpdateConfigurationSetEventDestinationResponseSchema = t.Object(
  {},
  {
    description:
      'An empty object that indicates that the event destination was updated successfully.',
  },
)

export const String2Schema = t.String()

export const EventDestinationDefinitionSchema = t.Object(
  {
    CloudWatchLogsDestination: t.Optional(CloudWatchLogsDestinationSchema),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KinesisFirehoseDestination: t.Optional(KinesisFirehoseDestinationSchema),
    MatchingEventTypes: t.Optional(EventTypesSchema),
    SnsDestination: t.Optional(SnsDestinationSchema),
  },
  { description: 'An object that defines a single event destination.' },
)

export const CreateConfigurationSetEventDestinationRequestSchema = t.Object(
  {
    EventDestination: t.Optional(EventDestinationDefinitionSchema),
    EventDestinationName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    title: 'CreateConfigurationSetEventDestinationRequest',
    description: 'Create a new event destination in a configuration set.',
  },
)

export const CreateConfigurationSetRequestSchema = t.Object(
  {
    ConfigurationSetName: t.Optional(
      t.Intersect([WordCharactersWithDelimitersSchema, t.Unknown()]),
    ),
  },
  {
    title: 'CreateConfigurationSetRequest',
    description: 'A request to create a new configuration set.',
  },
)

export const DeleteConfigurationSetEventDestinationRequestSchema = t.Object(
  {},
  { title: 'DeleteConfigurationSetEventDestinationRequest' },
)

export const DeleteConfigurationSetRequestSchema = t.Object(
  {},
  { title: 'DeleteConfigurationSetRequest' },
)

export const GetConfigurationSetEventDestinationsRequestSchema = t.Object(
  {},
  { title: 'GetConfigurationSetEventDestinationsRequest' },
)

export const ListConfigurationSetsRequestSchema = t.Object(
  {},
  { title: 'ListConfigurationSetsRequest' },
)

export const VoiceMessageContentSchema = t.Object(
  {
    CallInstructionsMessage: t.Optional(CallInstructionsMessageTypeSchema),
    PlainTextMessage: t.Optional(PlainTextMessageTypeSchema),
    SSMLMessage: t.Optional(SSMLMessageTypeSchema),
  },
  {
    description:
      'An object that contains a voice message and information about the recipient that you want to send it to.',
  },
)

export const SendVoiceMessageRequestSchema = t.Object(
  {
    CallerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConfigurationSetName: t.Optional(
      t.Intersect([WordCharactersWithDelimitersSchema, t.Unknown()]),
    ),
    Content: t.Optional(VoiceMessageContentSchema),
    DestinationPhoneNumber: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OriginationPhoneNumber: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { title: 'SendVoiceMessageRequest', description: 'SendVoiceMessageRequest' },
)

export const UpdateConfigurationSetEventDestinationRequestSchema = t.Object(
  { EventDestination: t.Optional(EventDestinationDefinitionSchema) },
  {
    title: 'UpdateConfigurationSetEventDestinationRequest',
    description: 'UpdateConfigurationSetEventDestinationRequest',
  },
)
