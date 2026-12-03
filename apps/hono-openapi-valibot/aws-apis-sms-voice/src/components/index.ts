import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CreateConfigurationSetResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'An empty object that indicates that the configuration set was successfully created.',
    ),
  ),
  v.metadata({ ref: 'CreateConfigurationSetResponse' }),
)

export type CreateConfigurationSetResponse = v.InferOutput<
  typeof CreateConfigurationSetResponseSchema
>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRequestsException' }),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'BadRequestException' }))

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const InternalServiceErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServiceErrorException' }),
)

export type InternalServiceErrorException = v.InferOutput<
  typeof InternalServiceErrorExceptionSchema
>

export const AlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AlreadyExistsException' }),
)

export type AlreadyExistsException = v.InferOutput<typeof AlreadyExistsExceptionSchema>

export const CreateConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'An empty object that indicates that the event destination was created successfully.',
    ),
  ),
  v.metadata({ ref: 'CreateConfigurationSetEventDestinationResponse' }),
)

export type CreateConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof CreateConfigurationSetEventDestinationResponseSchema
>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const CloudWatchLogsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IamRoleArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of an Amazon Identity and Access Management (IAM) role that is able to write event data to an Amazon CloudWatch destination.',
            ),
          ),
        ]),
        LogGroupArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Amazon CloudWatch Log Group that you want to record events in.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains information about an event destination that sends data to Amazon CloudWatch Logs.',
    ),
  ),
  v.metadata({ ref: 'CloudWatchLogsDestination' }),
)

export type CloudWatchLogsDestination = v.InferOutput<typeof CloudWatchLogsDestinationSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const KinesisFirehoseDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeliveryStreamArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of an IAM role that can write data to an Amazon Kinesis Data Firehose stream.',
            ),
          ),
        ]),
        IamRoleArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Amazon Kinesis Data Firehose destination that you want to use in the event destination.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains information about an event destination that sends data to Amazon Kinesis Data Firehose.',
    ),
  ),
  v.metadata({ ref: 'KinesisFirehoseDestination' }),
)

export type KinesisFirehoseDestination = v.InferOutput<typeof KinesisFirehoseDestinationSchema>

export const EventTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'INITIATED_CALL',
      'RINGING',
      'ANSWERED',
      'COMPLETED_CALL',
      'BUSY',
      'FAILED',
      'NO_ANSWER',
    ]),
    v.description('The types of events that are sent to the event destination.'),
  ),
  v.metadata({ ref: 'EventType' }),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventTypesSchema = v.pipe(
  v.pipe(
    v.array(EventTypeSchema),
    v.description(
      'An array of EventDestination objects. Each EventDestination object includes ARNs and other information that define an event destination.',
    ),
  ),
  v.metadata({ ref: 'EventTypes' }),
)

export type EventTypes = v.InferOutput<typeof EventTypesSchema>

export const SnsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TopicArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Amazon SNS topic that you want to publish events to.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains information about an event destination that sends data to Amazon SNS.',
    ),
  ),
  v.metadata({ ref: 'SnsDestination' }),
)

export type SnsDestination = v.InferOutput<typeof SnsDestinationSchema>

export const NotFoundExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NotFoundException' }))

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const DeleteConfigurationSetResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'An empty object that indicates that the configuration set was deleted successfully.',
    ),
  ),
  v.metadata({ ref: 'DeleteConfigurationSetResponse' }),
)

export type DeleteConfigurationSetResponse = v.InferOutput<
  typeof DeleteConfigurationSetResponseSchema
>

export const DeleteConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'An empty object that indicates that the event destination was deleted successfully.',
    ),
  ),
  v.metadata({ ref: 'DeleteConfigurationSetEventDestinationResponse' }),
)

export type DeleteConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof DeleteConfigurationSetEventDestinationResponseSchema
>

export const EventDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudWatchLogsDestination: CloudWatchLogsDestinationSchema,
        Enabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
            ),
          ),
        ]),
        KinesisFirehoseDestination: KinesisFirehoseDestinationSchema,
        MatchingEventTypes: EventTypesSchema,
        Name: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('A name that identifies the event destination configuration.'),
          ),
        ]),
        SnsDestination: SnsDestinationSchema,
      }),
    ),
    v.description('An object that defines an event destination.'),
  ),
  v.metadata({ ref: 'EventDestination' }),
)

export type EventDestination = v.InferOutput<typeof EventDestinationSchema>

export const EventDestinationsSchema = v.pipe(
  v.pipe(
    v.array(EventDestinationSchema),
    v.description(
      'An array of EventDestination objects. Each EventDestination object includes ARNs and other information that define an event destination.',
    ),
  ),
  v.metadata({ ref: 'EventDestinations' }),
)

export type EventDestinations = v.InferOutput<typeof EventDestinationsSchema>

export const GetConfigurationSetEventDestinationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ EventDestinations: EventDestinationsSchema })),
    v.description('An object that contains information about an event destination.'),
  ),
  v.metadata({ ref: 'GetConfigurationSetEventDestinationsResponse' }),
)

export type GetConfigurationSetEventDestinationsResponse = v.InferOutput<
  typeof GetConfigurationSetEventDestinationsResponseSchema
>

export const WordCharactersWithDelimitersSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'WordCharactersWithDelimiters' }),
)

export type WordCharactersWithDelimiters = v.InferOutput<typeof WordCharactersWithDelimitersSchema>

export const ConfigurationSetsSchema = v.pipe(
  v.pipe(
    v.array(WordCharactersWithDelimitersSchema),
    v.description(
      'An array that contains all of the configuration sets in your Amazon Pinpoint account in the current AWS Region.',
    ),
  ),
  v.metadata({ ref: 'ConfigurationSets' }),
)

export type ConfigurationSets = v.InferOutput<typeof ConfigurationSetsSchema>

export const NextTokenStringSchema = v.pipe(v.string(), v.metadata({ ref: 'NextTokenString' }))

export type NextTokenString = v.InferOutput<typeof NextTokenStringSchema>

export const ListConfigurationSetsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigurationSets: v.intersect([
          ConfigurationSetsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that contains a list of configuration sets for your account in the current region.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A token returned from a previous call to ListConfigurationSets to indicate the position in the list of configuration sets.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains information about the configuration sets for your account in the current region.',
    ),
  ),
  v.metadata({ ref: 'ListConfigurationSetsResponse' }),
)

export type ListConfigurationSetsResponse = v.InferOutput<
  typeof ListConfigurationSetsResponseSchema
>

export const SendVoiceMessageResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MessageId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A unique identifier for the voice message.')),
        ]),
      }),
    ),
    v.description(
      'An object that that contains the Message ID of a Voice message that was sent successfully.',
    ),
  ),
  v.metadata({ ref: 'SendVoiceMessageResponse' }),
)

export type SendVoiceMessageResponse = v.InferOutput<typeof SendVoiceMessageResponseSchema>

export const NonEmptyStringSchema = v.pipe(v.string(), v.metadata({ ref: 'NonEmptyString' }))

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const CallInstructionsMessageTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Text: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that defines a message that contains text formatted using Amazon Pinpoint Voice Instructions markup.',
    ),
  ),
  v.metadata({ ref: 'CallInstructionsMessageType' }),
)

export type CallInstructionsMessageType = v.InferOutput<typeof CallInstructionsMessageTypeSchema>

export const PlainTextMessageTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LanguageCode: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
            ),
          ),
        ]),
        Text: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description('The plain (not SSML-formatted) text to deliver to the recipient.'),
          ),
        ]),
        VoiceId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the voice that you want to use to deliver the message. For a complete list of supported voices, see the Amazon Polly Developer Guide.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An object that defines a message that contains unformatted text.'),
  ),
  v.metadata({ ref: 'PlainTextMessageType' }),
)

export type PlainTextMessageType = v.InferOutput<typeof PlainTextMessageTypeSchema>

export const SSMLMessageTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LanguageCode: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
            ),
          ),
        ]),
        Text: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The SSML-formatted text to deliver to the recipient.')),
        ]),
        VoiceId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the voice that you want to use to deliver the message. For a complete list of supported voices, see the Amazon Polly Developer Guide.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An object that defines a message that contains SSML-formatted text.'),
  ),
  v.metadata({ ref: 'SSMLMessageType' }),
)

export type SSMLMessageType = v.InferOutput<typeof SSMLMessageTypeSchema>

export const UpdateConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'An empty object that indicates that the event destination was updated successfully.',
    ),
  ),
  v.metadata({ ref: 'UpdateConfigurationSetEventDestinationResponse' }),
)

export type UpdateConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof UpdateConfigurationSetEventDestinationResponseSchema
>

export const String2Schema = v.pipe(v.string(), v.metadata({ ref: '__string' }))

export type String2 = v.InferOutput<typeof String2Schema>

export const EventDestinationDefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudWatchLogsDestination: CloudWatchLogsDestinationSchema,
        Enabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
            ),
          ),
        ]),
        KinesisFirehoseDestination: KinesisFirehoseDestinationSchema,
        MatchingEventTypes: EventTypesSchema,
        SnsDestination: SnsDestinationSchema,
      }),
    ),
    v.description('An object that defines a single event destination.'),
  ),
  v.metadata({ ref: 'EventDestinationDefinition' }),
)

export type EventDestinationDefinition = v.InferOutput<typeof EventDestinationDefinitionSchema>

export const CreateConfigurationSetEventDestinationRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EventDestination: EventDestinationDefinitionSchema,
        EventDestinationName: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('A name that identifies the event destination.')),
        ]),
      }),
    ),
    v.description('Create a new event destination in a configuration set.'),
  ),
  v.metadata({ ref: 'CreateConfigurationSetEventDestinationRequest' }),
)

export type CreateConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof CreateConfigurationSetEventDestinationRequestSchema
>

export const CreateConfigurationSetRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigurationSetName: v.intersect([
          WordCharactersWithDelimitersSchema,
          v.pipe(v.any(), v.description('The name that you want to give the configuration set.')),
        ]),
      }),
    ),
    v.description('A request to create a new configuration set.'),
  ),
  v.metadata({ ref: 'CreateConfigurationSetRequest' }),
)

export type CreateConfigurationSetRequest = v.InferOutput<
  typeof CreateConfigurationSetRequestSchema
>

export const DeleteConfigurationSetEventDestinationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteConfigurationSetEventDestinationRequest' }),
)

export type DeleteConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof DeleteConfigurationSetEventDestinationRequestSchema
>

export const DeleteConfigurationSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteConfigurationSetRequest' }),
)

export type DeleteConfigurationSetRequest = v.InferOutput<
  typeof DeleteConfigurationSetRequestSchema
>

export const GetConfigurationSetEventDestinationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetConfigurationSetEventDestinationsRequest' }),
)

export type GetConfigurationSetEventDestinationsRequest = v.InferOutput<
  typeof GetConfigurationSetEventDestinationsRequestSchema
>

export const ListConfigurationSetsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListConfigurationSetsRequest' }),
)

export type ListConfigurationSetsRequest = v.InferOutput<typeof ListConfigurationSetsRequestSchema>

export const VoiceMessageContentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CallInstructionsMessage: CallInstructionsMessageTypeSchema,
        PlainTextMessage: PlainTextMessageTypeSchema,
        SSMLMessage: SSMLMessageTypeSchema,
      }),
    ),
    v.description(
      'An object that contains a voice message and information about the recipient that you want to send it to.',
    ),
  ),
  v.metadata({ ref: 'VoiceMessageContent' }),
)

export type VoiceMessageContent = v.InferOutput<typeof VoiceMessageContentSchema>

export const SendVoiceMessageRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CallerId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The phone number that appears on recipients' devices when they receive the message.",
            ),
          ),
        ]),
        ConfigurationSetName: v.intersect([
          WordCharactersWithDelimitersSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the configuration set that you want to use to send the message.',
            ),
          ),
        ]),
        Content: VoiceMessageContentSchema,
        DestinationPhoneNumber: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description('The phone number that you want to send the voice message to.'),
          ),
        ]),
        OriginationPhoneNumber: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
            ),
          ),
        ]),
      }),
    ),
    v.description('SendVoiceMessageRequest'),
  ),
  v.metadata({ ref: 'SendVoiceMessageRequest' }),
)

export type SendVoiceMessageRequest = v.InferOutput<typeof SendVoiceMessageRequestSchema>

export const UpdateConfigurationSetEventDestinationRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ EventDestination: EventDestinationDefinitionSchema })),
    v.description('UpdateConfigurationSetEventDestinationRequest'),
  ),
  v.metadata({ ref: 'UpdateConfigurationSetEventDestinationRequest' }),
)

export type UpdateConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof UpdateConfigurationSetEventDestinationRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
