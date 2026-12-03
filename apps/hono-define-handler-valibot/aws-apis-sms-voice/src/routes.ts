import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CreateConfigurationSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An empty object that indicates that the configuration set was successfully created.',
  ),
)

export type CreateConfigurationSetResponse = v.InferOutput<
  typeof CreateConfigurationSetResponseSchema
>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const InternalServiceErrorExceptionSchema = v.any()

export type InternalServiceErrorException = v.InferOutput<
  typeof InternalServiceErrorExceptionSchema
>

export const AlreadyExistsExceptionSchema = v.any()

export type AlreadyExistsException = v.InferOutput<typeof AlreadyExistsExceptionSchema>

export const CreateConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An empty object that indicates that the event destination was created successfully.',
  ),
)

export type CreateConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof CreateConfigurationSetEventDestinationResponseSchema
>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const CloudWatchLogsDestinationSchema = v.pipe(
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
)

export type CloudWatchLogsDestination = v.InferOutput<typeof CloudWatchLogsDestinationSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const KinesisFirehoseDestinationSchema = v.pipe(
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
)

export type KinesisFirehoseDestination = v.InferOutput<typeof KinesisFirehoseDestinationSchema>

export const EventTypeSchema = v.pipe(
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
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventTypesSchema = v.pipe(
  v.array(EventTypeSchema),
  v.description(
    'An array of EventDestination objects. Each EventDestination object includes ARNs and other information that define an event destination.',
  ),
)

export type EventTypes = v.InferOutput<typeof EventTypesSchema>

export const SnsDestinationSchema = v.pipe(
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
)

export type SnsDestination = v.InferOutput<typeof SnsDestinationSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const DeleteConfigurationSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An empty object that indicates that the configuration set was deleted successfully.',
  ),
)

export type DeleteConfigurationSetResponse = v.InferOutput<
  typeof DeleteConfigurationSetResponseSchema
>

export const DeleteConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An empty object that indicates that the event destination was deleted successfully.',
  ),
)

export type DeleteConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof DeleteConfigurationSetEventDestinationResponseSchema
>

export const EventDestinationSchema = v.pipe(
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
)

export type EventDestination = v.InferOutput<typeof EventDestinationSchema>

export const EventDestinationsSchema = v.pipe(
  v.array(EventDestinationSchema),
  v.description(
    'An array of EventDestination objects. Each EventDestination object includes ARNs and other information that define an event destination.',
  ),
)

export type EventDestinations = v.InferOutput<typeof EventDestinationsSchema>

export const GetConfigurationSetEventDestinationsResponseSchema = v.pipe(
  v.partial(v.object({ EventDestinations: EventDestinationsSchema })),
  v.description('An object that contains information about an event destination.'),
)

export type GetConfigurationSetEventDestinationsResponse = v.InferOutput<
  typeof GetConfigurationSetEventDestinationsResponseSchema
>

export const WordCharactersWithDelimitersSchema = v.string()

export type WordCharactersWithDelimiters = v.InferOutput<typeof WordCharactersWithDelimitersSchema>

export const ConfigurationSetsSchema = v.pipe(
  v.array(WordCharactersWithDelimitersSchema),
  v.description(
    'An array that contains all of the configuration sets in your Amazon Pinpoint account in the current AWS Region.',
  ),
)

export type ConfigurationSets = v.InferOutput<typeof ConfigurationSetsSchema>

export const NextTokenStringSchema = v.string()

export type NextTokenString = v.InferOutput<typeof NextTokenStringSchema>

export const ListConfigurationSetsResponseSchema = v.pipe(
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
)

export type ListConfigurationSetsResponse = v.InferOutput<
  typeof ListConfigurationSetsResponseSchema
>

export const SendVoiceMessageResponseSchema = v.pipe(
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
)

export type SendVoiceMessageResponse = v.InferOutput<typeof SendVoiceMessageResponseSchema>

export const NonEmptyStringSchema = v.string()

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const CallInstructionsMessageTypeSchema = v.pipe(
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
)

export type CallInstructionsMessageType = v.InferOutput<typeof CallInstructionsMessageTypeSchema>

export const PlainTextMessageTypeSchema = v.pipe(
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
)

export type PlainTextMessageType = v.InferOutput<typeof PlainTextMessageTypeSchema>

export const SSMLMessageTypeSchema = v.pipe(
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
)

export type SSMLMessageType = v.InferOutput<typeof SSMLMessageTypeSchema>

export const UpdateConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An empty object that indicates that the event destination was updated successfully.',
  ),
)

export type UpdateConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof UpdateConfigurationSetEventDestinationResponseSchema
>

export const String2Schema = v.string()

export type String2 = v.InferOutput<typeof String2Schema>

export const EventDestinationDefinitionSchema = v.pipe(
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
)

export type EventDestinationDefinition = v.InferOutput<typeof EventDestinationDefinitionSchema>

export const CreateConfigurationSetEventDestinationRequestSchema = v.pipe(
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
)

export type CreateConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof CreateConfigurationSetEventDestinationRequestSchema
>

export const CreateConfigurationSetRequestSchema = v.pipe(
  v.partial(
    v.object({
      ConfigurationSetName: v.intersect([
        WordCharactersWithDelimitersSchema,
        v.pipe(v.any(), v.description('The name that you want to give the configuration set.')),
      ]),
    }),
  ),
  v.description('A request to create a new configuration set.'),
)

export type CreateConfigurationSetRequest = v.InferOutput<
  typeof CreateConfigurationSetRequestSchema
>

export const DeleteConfigurationSetEventDestinationRequestSchema = v.partial(v.object({}))

export type DeleteConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof DeleteConfigurationSetEventDestinationRequestSchema
>

export const DeleteConfigurationSetRequestSchema = v.partial(v.object({}))

export type DeleteConfigurationSetRequest = v.InferOutput<
  typeof DeleteConfigurationSetRequestSchema
>

export const GetConfigurationSetEventDestinationsRequestSchema = v.partial(v.object({}))

export type GetConfigurationSetEventDestinationsRequest = v.InferOutput<
  typeof GetConfigurationSetEventDestinationsRequestSchema
>

export const ListConfigurationSetsRequestSchema = v.partial(v.object({}))

export type ListConfigurationSetsRequest = v.InferOutput<typeof ListConfigurationSetsRequestSchema>

export const VoiceMessageContentSchema = v.pipe(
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
)

export type VoiceMessageContent = v.InferOutput<typeof VoiceMessageContentSchema>

export const SendVoiceMessageRequestSchema = v.pipe(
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
)

export type SendVoiceMessageRequest = v.InferOutput<typeof SendVoiceMessageRequestSchema>

export const UpdateConfigurationSetEventDestinationRequestSchema = v.pipe(
  v.partial(v.object({ EventDestination: EventDestinationDefinitionSchema })),
  v.description('UpdateConfigurationSetEventDestinationRequest'),
)

export type UpdateConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof UpdateConfigurationSetEventDestinationRequestSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV1SmsVoiceConfigurationSetsHandler = defineHandler({
  query: v.partial(v.object({ NextToken: v.string(), PageSize: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListConfigurationSetsResponseSchema,
})

export const postV1SmsVoiceConfigurationSetsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description('The name that you want to give the configuration set.'),
      ),
    }),
  ),
  response: CreateConfigurationSetResponseSchema,
})

export const getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsHandler =
  defineHandler({
    param: v.object({ ConfigurationSetName: v.string() }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: GetConfigurationSetEventDestinationsResponseSchema,
  })

export const postV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsHandler =
  defineHandler({
    param: v.object({ ConfigurationSetName: v.string() }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    json: v.partial(
      v.object({
        EventDestination: v.pipe(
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
        EventDestinationName: v.pipe(
          v.string(),
          v.description('A name that identifies the event destination.'),
        ),
      }),
    ),
    response: CreateConfigurationSetEventDestinationResponseSchema,
  })

export const deleteV1SmsVoiceConfigurationSetsConfigurationSetNameHandler = defineHandler({
  param: v.object({ ConfigurationSetName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteConfigurationSetResponseSchema,
})

export const putV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler =
  defineHandler({
    param: v.object({ ConfigurationSetName: v.string(), EventDestinationName: v.string() }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    json: v.partial(
      v.object({
        EventDestination: v.pipe(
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
      }),
    ),
    response: UpdateConfigurationSetEventDestinationResponseSchema,
  })

export const deleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler =
  defineHandler({
    param: v.object({ ConfigurationSetName: v.string(), EventDestinationName: v.string() }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: DeleteConfigurationSetEventDestinationResponseSchema,
  })

export const postV1SmsVoiceVoiceMessageHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      CallerId: v.pipe(
        v.string(),
        v.description(
          "The phone number that appears on recipients' devices when they receive the message.",
        ),
      ),
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          'The name of the configuration set that you want to use to send the message.',
        ),
      ),
      Content: v.pipe(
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
      DestinationPhoneNumber: v.pipe(
        v.string(),
        v.description('The phone number that you want to send the voice message to.'),
      ),
      OriginationPhoneNumber: v.pipe(
        v.string(),
        v.description(
          "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
        ),
      ),
    }),
  ),
  response: SendVoiceMessageResponseSchema,
})
