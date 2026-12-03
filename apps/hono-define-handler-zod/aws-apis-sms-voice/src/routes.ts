import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CreateConfigurationSetResponseSchema = z
  .object({})
  .meta({
    description:
      'An empty object that indicates that the configuration set was successfully created.',
  })

export type CreateConfigurationSetResponse = z.infer<typeof CreateConfigurationSetResponseSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const InternalServiceErrorExceptionSchema = z.any()

export type InternalServiceErrorException = z.infer<typeof InternalServiceErrorExceptionSchema>

export const AlreadyExistsExceptionSchema = z.any()

export type AlreadyExistsException = z.infer<typeof AlreadyExistsExceptionSchema>

export const CreateConfigurationSetEventDestinationResponseSchema = z
  .object({})
  .meta({
    description:
      'An empty object that indicates that the event destination was created successfully.',
  })

export type CreateConfigurationSetEventDestinationResponse = z.infer<
  typeof CreateConfigurationSetEventDestinationResponseSchema
>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const CloudWatchLogsDestinationSchema = z
  .object({
    IamRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an Amazon Identity and Access Management (IAM) role that is able to write event data to an Amazon CloudWatch destination.',
          }),
      )
      .exactOptional(),
    LogGroupArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon CloudWatch Log Group that you want to record events in.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about an event destination that sends data to Amazon CloudWatch Logs.',
  })

export type CloudWatchLogsDestination = z.infer<typeof CloudWatchLogsDestinationSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const KinesisFirehoseDestinationSchema = z
  .object({
    DeliveryStreamArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an IAM role that can write data to an Amazon Kinesis Data Firehose stream.',
          }),
      )
      .exactOptional(),
    IamRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon Kinesis Data Firehose destination that you want to use in the event destination.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about an event destination that sends data to Amazon Kinesis Data Firehose.',
  })

export type KinesisFirehoseDestination = z.infer<typeof KinesisFirehoseDestinationSchema>

export const EventTypeSchema = z
  .enum(['INITIATED_CALL', 'RINGING', 'ANSWERED', 'COMPLETED_CALL', 'BUSY', 'FAILED', 'NO_ANSWER'])
  .meta({ description: 'The types of events that are sent to the event destination.' })

export type EventType = z.infer<typeof EventTypeSchema>

export const EventTypesSchema = z
  .array(EventTypeSchema)
  .meta({
    description:
      'An array of EventDestination objects. Each EventDestination object includes ARNs and other information that define an event destination.',
  })

export type EventTypes = z.infer<typeof EventTypesSchema>

export const SnsDestinationSchema = z
  .object({
    TopicArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon SNS topic that you want to publish events to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about an event destination that sends data to Amazon SNS.',
  })

export type SnsDestination = z.infer<typeof SnsDestinationSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const DeleteConfigurationSetResponseSchema = z
  .object({})
  .meta({
    description:
      'An empty object that indicates that the configuration set was deleted successfully.',
  })

export type DeleteConfigurationSetResponse = z.infer<typeof DeleteConfigurationSetResponseSchema>

export const DeleteConfigurationSetEventDestinationResponseSchema = z
  .object({})
  .meta({
    description:
      'An empty object that indicates that the event destination was deleted successfully.',
  })

export type DeleteConfigurationSetEventDestinationResponse = z.infer<
  typeof DeleteConfigurationSetEventDestinationResponseSchema
>

export const EventDestinationSchema = z
  .object({
    CloudWatchLogsDestination: CloudWatchLogsDestinationSchema.exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
          }),
      )
      .exactOptional(),
    KinesisFirehoseDestination: KinesisFirehoseDestinationSchema.exactOptional(),
    MatchingEventTypes: EventTypesSchema.exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'A name that identifies the event destination configuration.' }),
      )
      .exactOptional(),
    SnsDestination: SnsDestinationSchema.exactOptional(),
  })
  .meta({ description: 'An object that defines an event destination.' })

export type EventDestination = z.infer<typeof EventDestinationSchema>

export const EventDestinationsSchema = z
  .array(EventDestinationSchema)
  .meta({
    description:
      'An array of EventDestination objects. Each EventDestination object includes ARNs and other information that define an event destination.',
  })

export type EventDestinations = z.infer<typeof EventDestinationsSchema>

export const GetConfigurationSetEventDestinationsResponseSchema = z
  .object({ EventDestinations: EventDestinationsSchema.exactOptional() })
  .meta({ description: 'An object that contains information about an event destination.' })

export type GetConfigurationSetEventDestinationsResponse = z.infer<
  typeof GetConfigurationSetEventDestinationsResponseSchema
>

export const WordCharactersWithDelimitersSchema = z.string()

export type WordCharactersWithDelimiters = z.infer<typeof WordCharactersWithDelimitersSchema>

export const ConfigurationSetsSchema = z
  .array(WordCharactersWithDelimitersSchema)
  .meta({
    description:
      'An array that contains all of the configuration sets in your Amazon Pinpoint account in the current AWS Region.',
  })

export type ConfigurationSets = z.infer<typeof ConfigurationSetsSchema>

export const NextTokenStringSchema = z.string()

export type NextTokenString = z.infer<typeof NextTokenStringSchema>

export const ListConfigurationSetsResponseSchema = z
  .object({
    ConfigurationSets: z
      .intersection(
        ConfigurationSetsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains a list of configuration sets for your account in the current region.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenStringSchema,
        z
          .any()
          .meta({
            description:
              'A token returned from a previous call to ListConfigurationSets to indicate the position in the list of configuration sets.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the configuration sets for your account in the current region.',
  })

export type ListConfigurationSetsResponse = z.infer<typeof ListConfigurationSetsResponseSchema>

export const SendVoiceMessageResponseSchema = z
  .object({
    MessageId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique identifier for the voice message.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that that contains the Message ID of a Voice message that was sent successfully.',
  })

export type SendVoiceMessageResponse = z.infer<typeof SendVoiceMessageResponseSchema>

export const NonEmptyStringSchema = z.string()

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const CallInstructionsMessageTypeSchema = z
  .object({
    Text: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that defines a message that contains text formatted using Amazon Pinpoint Voice Instructions markup.',
  })

export type CallInstructionsMessageType = z.infer<typeof CallInstructionsMessageTypeSchema>

export const PlainTextMessageTypeSchema = z
  .object({
    LanguageCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The plain (not SSML-formatted) text to deliver to the recipient.',
          }),
      )
      .exactOptional(),
    VoiceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the voice that you want to use to deliver the message. For a complete list of supported voices, see the Amazon Polly Developer Guide.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that defines a message that contains unformatted text.' })

export type PlainTextMessageType = z.infer<typeof PlainTextMessageTypeSchema>

export const SSMLMessageTypeSchema = z
  .object({
    LanguageCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The SSML-formatted text to deliver to the recipient.' }),
      )
      .exactOptional(),
    VoiceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the voice that you want to use to deliver the message. For a complete list of supported voices, see the Amazon Polly Developer Guide.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that defines a message that contains SSML-formatted text.' })

export type SSMLMessageType = z.infer<typeof SSMLMessageTypeSchema>

export const UpdateConfigurationSetEventDestinationResponseSchema = z
  .object({})
  .meta({
    description:
      'An empty object that indicates that the event destination was updated successfully.',
  })

export type UpdateConfigurationSetEventDestinationResponse = z.infer<
  typeof UpdateConfigurationSetEventDestinationResponseSchema
>

export const String2Schema = z.string()

export type String2 = z.infer<typeof String2Schema>

export const EventDestinationDefinitionSchema = z
  .object({
    CloudWatchLogsDestination: CloudWatchLogsDestinationSchema.exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
          }),
      )
      .exactOptional(),
    KinesisFirehoseDestination: KinesisFirehoseDestinationSchema.exactOptional(),
    MatchingEventTypes: EventTypesSchema.exactOptional(),
    SnsDestination: SnsDestinationSchema.exactOptional(),
  })
  .meta({ description: 'An object that defines a single event destination.' })

export type EventDestinationDefinition = z.infer<typeof EventDestinationDefinitionSchema>

export const CreateConfigurationSetEventDestinationRequestSchema = z
  .object({
    EventDestination: EventDestinationDefinitionSchema.exactOptional(),
    EventDestinationName: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'A name that identifies the event destination.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Create a new event destination in a configuration set.' })

export type CreateConfigurationSetEventDestinationRequest = z.infer<
  typeof CreateConfigurationSetEventDestinationRequestSchema
>

export const CreateConfigurationSetRequestSchema = z
  .object({
    ConfigurationSetName: z
      .intersection(
        WordCharactersWithDelimitersSchema,
        z.any().meta({ description: 'The name that you want to give the configuration set.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to create a new configuration set.' })

export type CreateConfigurationSetRequest = z.infer<typeof CreateConfigurationSetRequestSchema>

export const DeleteConfigurationSetEventDestinationRequestSchema = z.object({})

export type DeleteConfigurationSetEventDestinationRequest = z.infer<
  typeof DeleteConfigurationSetEventDestinationRequestSchema
>

export const DeleteConfigurationSetRequestSchema = z.object({})

export type DeleteConfigurationSetRequest = z.infer<typeof DeleteConfigurationSetRequestSchema>

export const GetConfigurationSetEventDestinationsRequestSchema = z.object({})

export type GetConfigurationSetEventDestinationsRequest = z.infer<
  typeof GetConfigurationSetEventDestinationsRequestSchema
>

export const ListConfigurationSetsRequestSchema = z.object({})

export type ListConfigurationSetsRequest = z.infer<typeof ListConfigurationSetsRequestSchema>

export const VoiceMessageContentSchema = z
  .object({
    CallInstructionsMessage: CallInstructionsMessageTypeSchema.exactOptional(),
    PlainTextMessage: PlainTextMessageTypeSchema.exactOptional(),
    SSMLMessage: SSMLMessageTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'An object that contains a voice message and information about the recipient that you want to send it to.',
  })

export type VoiceMessageContent = z.infer<typeof VoiceMessageContentSchema>

export const SendVoiceMessageRequestSchema = z
  .object({
    CallerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The phone number that appears on recipients' devices when they receive the message.",
          }),
      )
      .exactOptional(),
    ConfigurationSetName: z
      .intersection(
        WordCharactersWithDelimitersSchema,
        z
          .any()
          .meta({
            description:
              'The name of the configuration set that you want to use to send the message.',
          }),
      )
      .exactOptional(),
    Content: VoiceMessageContentSchema.exactOptional(),
    DestinationPhoneNumber: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The phone number that you want to send the voice message to.' }),
      )
      .exactOptional(),
    OriginationPhoneNumber: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'SendVoiceMessageRequest' })

export type SendVoiceMessageRequest = z.infer<typeof SendVoiceMessageRequestSchema>

export const UpdateConfigurationSetEventDestinationRequestSchema = z
  .object({ EventDestination: EventDestinationDefinitionSchema.exactOptional() })
  .meta({ description: 'UpdateConfigurationSetEventDestinationRequest' })

export type UpdateConfigurationSetEventDestinationRequest = z.infer<
  typeof UpdateConfigurationSetEventDestinationRequestSchema
>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV1SmsVoiceConfigurationSetsHandler = defineHandler({
  query: z.object({ NextToken: z.string().exactOptional(), PageSize: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListConfigurationSetsResponseSchema,
})

export const postV1SmsVoiceConfigurationSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ConfigurationSetName: z
      .string()
      .meta({ description: 'The name that you want to give the configuration set.' })
      .exactOptional(),
  }),
  response: CreateConfigurationSetResponseSchema,
})

export const getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsHandler =
  defineHandler({
    param: z.object({ ConfigurationSetName: z.string() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetConfigurationSetEventDestinationsResponseSchema,
  })

export const postV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsHandler =
  defineHandler({
    param: z.object({ ConfigurationSetName: z.string() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      EventDestination: z
        .object({
          CloudWatchLogsDestination: CloudWatchLogsDestinationSchema.exactOptional(),
          Enabled: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
                }),
            )
            .exactOptional(),
          KinesisFirehoseDestination: KinesisFirehoseDestinationSchema.exactOptional(),
          MatchingEventTypes: EventTypesSchema.exactOptional(),
          SnsDestination: SnsDestinationSchema.exactOptional(),
        })
        .meta({ description: 'An object that defines a single event destination.' })
        .exactOptional(),
      EventDestinationName: z
        .string()
        .meta({ description: 'A name that identifies the event destination.' })
        .exactOptional(),
    }),
    response: CreateConfigurationSetEventDestinationResponseSchema,
  })

export const deleteV1SmsVoiceConfigurationSetsConfigurationSetNameHandler = defineHandler({
  param: z.object({ ConfigurationSetName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteConfigurationSetResponseSchema,
})

export const putV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler =
  defineHandler({
    param: z.object({ ConfigurationSetName: z.string(), EventDestinationName: z.string() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      EventDestination: z
        .object({
          CloudWatchLogsDestination: CloudWatchLogsDestinationSchema.exactOptional(),
          Enabled: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
                }),
            )
            .exactOptional(),
          KinesisFirehoseDestination: KinesisFirehoseDestinationSchema.exactOptional(),
          MatchingEventTypes: EventTypesSchema.exactOptional(),
          SnsDestination: SnsDestinationSchema.exactOptional(),
        })
        .meta({ description: 'An object that defines a single event destination.' })
        .exactOptional(),
    }),
    response: UpdateConfigurationSetEventDestinationResponseSchema,
  })

export const deleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler =
  defineHandler({
    param: z.object({ ConfigurationSetName: z.string(), EventDestinationName: z.string() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DeleteConfigurationSetEventDestinationResponseSchema,
  })

export const postV1SmsVoiceVoiceMessageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    CallerId: z
      .string()
      .meta({
        description:
          "The phone number that appears on recipients' devices when they receive the message.",
      })
      .exactOptional(),
    ConfigurationSetName: z
      .string()
      .meta({
        description: 'The name of the configuration set that you want to use to send the message.',
      })
      .exactOptional(),
    Content: z
      .object({
        CallInstructionsMessage: CallInstructionsMessageTypeSchema.exactOptional(),
        PlainTextMessage: PlainTextMessageTypeSchema.exactOptional(),
        SSMLMessage: SSMLMessageTypeSchema.exactOptional(),
      })
      .meta({
        description:
          'An object that contains a voice message and information about the recipient that you want to send it to.',
      })
      .exactOptional(),
    DestinationPhoneNumber: z
      .string()
      .meta({ description: 'The phone number that you want to send the voice message to.' })
      .exactOptional(),
    OriginationPhoneNumber: z
      .string()
      .meta({
        description:
          "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
      })
      .exactOptional(),
  }),
  response: SendVoiceMessageResponseSchema,
})
