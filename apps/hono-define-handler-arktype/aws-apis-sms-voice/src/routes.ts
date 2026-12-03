import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CreateConfigurationSetResponseSchema = type({}).describe(
  'An empty object that indicates that the configuration set was successfully created.',
)

export type CreateConfigurationSetResponse = typeof CreateConfigurationSetResponseSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const InternalServiceErrorExceptionSchema = type('unknown')

export type InternalServiceErrorException = typeof InternalServiceErrorExceptionSchema.infer

export const AlreadyExistsExceptionSchema = type('unknown')

export type AlreadyExistsException = typeof AlreadyExistsExceptionSchema.infer

export const CreateConfigurationSetEventDestinationResponseSchema = type({}).describe(
  'An empty object that indicates that the event destination was created successfully.',
)

export type CreateConfigurationSetEventDestinationResponse =
  typeof CreateConfigurationSetEventDestinationResponseSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const CloudWatchLogsDestinationSchema = type({
  'IamRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Amazon Identity and Access Management (IAM) role that is able to write event data to an Amazon CloudWatch destination.',
    ),
  ),
  'LogGroupArn?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the Amazon CloudWatch Log Group that you want to record events in.',
    ),
  ),
}).describe(
  'An object that contains information about an event destination that sends data to Amazon CloudWatch Logs.',
)

export type CloudWatchLogsDestination = typeof CloudWatchLogsDestinationSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const KinesisFirehoseDestinationSchema = type({
  'DeliveryStreamArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role that can write data to an Amazon Kinesis Data Firehose stream.',
    ),
  ),
  'IamRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Kinesis Data Firehose destination that you want to use in the event destination.',
    ),
  ),
}).describe(
  'An object that contains information about an event destination that sends data to Amazon Kinesis Data Firehose.',
)

export type KinesisFirehoseDestination = typeof KinesisFirehoseDestinationSchema.infer

export const EventTypeSchema = type(
  "'INITIATED_CALL' | 'RINGING' | 'ANSWERED' | 'COMPLETED_CALL' | 'BUSY' | 'FAILED' | 'NO_ANSWER'",
).describe('The types of events that are sent to the event destination.')

export type EventType = typeof EventTypeSchema.infer

export const EventTypesSchema = type(EventTypeSchema)
  .array()
  .describe(
    'An array of EventDestination objects. Each EventDestination object includes ARNs and other information that define an event destination.',
  )

export type EventTypes = typeof EventTypesSchema.infer

export const SnsDestinationSchema = type({
  'TopicArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic that you want to publish events to.',
    ),
  ),
}).describe(
  'An object that contains information about an event destination that sends data to Amazon SNS.',
)

export type SnsDestination = typeof SnsDestinationSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const DeleteConfigurationSetResponseSchema = type({}).describe(
  'An empty object that indicates that the configuration set was deleted successfully.',
)

export type DeleteConfigurationSetResponse = typeof DeleteConfigurationSetResponseSchema.infer

export const DeleteConfigurationSetEventDestinationResponseSchema = type({}).describe(
  'An empty object that indicates that the event destination was deleted successfully.',
)

export type DeleteConfigurationSetEventDestinationResponse =
  typeof DeleteConfigurationSetEventDestinationResponseSchema.infer

export const EventDestinationSchema = type({
  'CloudWatchLogsDestination?': CloudWatchLogsDestinationSchema,
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
    ),
  ),
  'KinesisFirehoseDestination?': KinesisFirehoseDestinationSchema,
  'MatchingEventTypes?': EventTypesSchema,
  'Name?': type(StringSchema).and(
    type('unknown').describe('A name that identifies the event destination configuration.'),
  ),
  'SnsDestination?': SnsDestinationSchema,
}).describe('An object that defines an event destination.')

export type EventDestination = typeof EventDestinationSchema.infer

export const EventDestinationsSchema = type(EventDestinationSchema)
  .array()
  .describe(
    'An array of EventDestination objects. Each EventDestination object includes ARNs and other information that define an event destination.',
  )

export type EventDestinations = typeof EventDestinationsSchema.infer

export const GetConfigurationSetEventDestinationsResponseSchema = type({
  'EventDestinations?': EventDestinationsSchema,
}).describe('An object that contains information about an event destination.')

export type GetConfigurationSetEventDestinationsResponse =
  typeof GetConfigurationSetEventDestinationsResponseSchema.infer

export const WordCharactersWithDelimitersSchema = type('string')

export type WordCharactersWithDelimiters = typeof WordCharactersWithDelimitersSchema.infer

export const ConfigurationSetsSchema = type(WordCharactersWithDelimitersSchema)
  .array()
  .describe(
    'An array that contains all of the configuration sets in your Amazon Pinpoint account in the current AWS Region.',
  )

export type ConfigurationSets = typeof ConfigurationSetsSchema.infer

export const NextTokenStringSchema = type('string')

export type NextTokenString = typeof NextTokenStringSchema.infer

export const ListConfigurationSetsResponseSchema = type({
  'ConfigurationSets?': type(ConfigurationSetsSchema).and(
    type('unknown').describe(
      'An object that contains a list of configuration sets for your account in the current region.',
    ),
  ),
  'NextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe(
      'A token returned from a previous call to ListConfigurationSets to indicate the position in the list of configuration sets.',
    ),
  ),
}).describe(
  'An object that contains information about the configuration sets for your account in the current region.',
)

export type ListConfigurationSetsResponse = typeof ListConfigurationSetsResponseSchema.infer

export const SendVoiceMessageResponseSchema = type({
  'MessageId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the voice message.'),
  ),
}).describe(
  'An object that that contains the Message ID of a Voice message that was sent successfully.',
)

export type SendVoiceMessageResponse = typeof SendVoiceMessageResponseSchema.infer

export const NonEmptyStringSchema = type('string')

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const CallInstructionsMessageTypeSchema = type({
  'Text?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
    ),
  ),
}).describe(
  'An object that defines a message that contains text formatted using Amazon Pinpoint Voice Instructions markup.',
)

export type CallInstructionsMessageType = typeof CallInstructionsMessageTypeSchema.infer

export const PlainTextMessageTypeSchema = type({
  'LanguageCode?': type(StringSchema).and(
    type('unknown').describe(
      'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
    ),
  ),
  'Text?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The plain (not SSML-formatted) text to deliver to the recipient.'),
  ),
  'VoiceId?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the voice that you want to use to deliver the message. For a complete list of supported voices, see the Amazon Polly Developer Guide.',
    ),
  ),
}).describe('An object that defines a message that contains unformatted text.')

export type PlainTextMessageType = typeof PlainTextMessageTypeSchema.infer

export const SSMLMessageTypeSchema = type({
  'LanguageCode?': type(StringSchema).and(
    type('unknown').describe(
      'The language to use when delivering the message. For a complete list of supported languages, see the Amazon Polly Developer Guide.',
    ),
  ),
  'Text?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The SSML-formatted text to deliver to the recipient.'),
  ),
  'VoiceId?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the voice that you want to use to deliver the message. For a complete list of supported voices, see the Amazon Polly Developer Guide.',
    ),
  ),
}).describe('An object that defines a message that contains SSML-formatted text.')

export type SSMLMessageType = typeof SSMLMessageTypeSchema.infer

export const UpdateConfigurationSetEventDestinationResponseSchema = type({}).describe(
  'An empty object that indicates that the event destination was updated successfully.',
)

export type UpdateConfigurationSetEventDestinationResponse =
  typeof UpdateConfigurationSetEventDestinationResponseSchema.infer

export const String2Schema = type('string')

export type String2 = typeof String2Schema.infer

export const EventDestinationDefinitionSchema = type({
  'CloudWatchLogsDestination?': CloudWatchLogsDestinationSchema,
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
    ),
  ),
  'KinesisFirehoseDestination?': KinesisFirehoseDestinationSchema,
  'MatchingEventTypes?': EventTypesSchema,
  'SnsDestination?': SnsDestinationSchema,
}).describe('An object that defines a single event destination.')

export type EventDestinationDefinition = typeof EventDestinationDefinitionSchema.infer

export const CreateConfigurationSetEventDestinationRequestSchema = type({
  'EventDestination?': EventDestinationDefinitionSchema,
  'EventDestinationName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A name that identifies the event destination.'),
  ),
}).describe('Create a new event destination in a configuration set.')

export type CreateConfigurationSetEventDestinationRequest =
  typeof CreateConfigurationSetEventDestinationRequestSchema.infer

export const CreateConfigurationSetRequestSchema = type({
  'ConfigurationSetName?': type(WordCharactersWithDelimitersSchema).and(
    type('unknown').describe('The name that you want to give the configuration set.'),
  ),
}).describe('A request to create a new configuration set.')

export type CreateConfigurationSetRequest = typeof CreateConfigurationSetRequestSchema.infer

export const DeleteConfigurationSetEventDestinationRequestSchema = type({})

export type DeleteConfigurationSetEventDestinationRequest =
  typeof DeleteConfigurationSetEventDestinationRequestSchema.infer

export const DeleteConfigurationSetRequestSchema = type({})

export type DeleteConfigurationSetRequest = typeof DeleteConfigurationSetRequestSchema.infer

export const GetConfigurationSetEventDestinationsRequestSchema = type({})

export type GetConfigurationSetEventDestinationsRequest =
  typeof GetConfigurationSetEventDestinationsRequestSchema.infer

export const ListConfigurationSetsRequestSchema = type({})

export type ListConfigurationSetsRequest = typeof ListConfigurationSetsRequestSchema.infer

export const VoiceMessageContentSchema = type({
  'CallInstructionsMessage?': CallInstructionsMessageTypeSchema,
  'PlainTextMessage?': PlainTextMessageTypeSchema,
  'SSMLMessage?': SSMLMessageTypeSchema,
}).describe(
  'An object that contains a voice message and information about the recipient that you want to send it to.',
)

export type VoiceMessageContent = typeof VoiceMessageContentSchema.infer

export const SendVoiceMessageRequestSchema = type({
  'CallerId?': type(StringSchema).and(
    type('unknown').describe(
      "The phone number that appears on recipients' devices when they receive the message.",
    ),
  ),
  'ConfigurationSetName?': type(WordCharactersWithDelimitersSchema).and(
    type('unknown').describe(
      'The name of the configuration set that you want to use to send the message.',
    ),
  ),
  'Content?': VoiceMessageContentSchema,
  'DestinationPhoneNumber?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The phone number that you want to send the voice message to.'),
  ),
  'OriginationPhoneNumber?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
    ),
  ),
}).describe('SendVoiceMessageRequest')

export type SendVoiceMessageRequest = typeof SendVoiceMessageRequestSchema.infer

export const UpdateConfigurationSetEventDestinationRequestSchema = type({
  'EventDestination?': EventDestinationDefinitionSchema,
}).describe('UpdateConfigurationSetEventDestinationRequest')

export type UpdateConfigurationSetEventDestinationRequest =
  typeof UpdateConfigurationSetEventDestinationRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV1SmsVoiceConfigurationSetsHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string', 'PageSize?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListConfigurationSetsResponseSchema['~standard'] },
})

export const postV1SmsVoiceConfigurationSetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ConfigurationSetName?': type('string').describe(
        'The name that you want to give the configuration set.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateConfigurationSetResponseSchema['~standard'] },
})

export const getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsHandler =
  defineHandler({
    param: { '~standard': type({ ConfigurationSetName: 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetConfigurationSetEventDestinationsResponseSchema['~standard'] },
  })

export const postV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsHandler =
  defineHandler({
    param: { '~standard': type({ ConfigurationSetName: 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'EventDestination?': type({
          'CloudWatchLogsDestination?': CloudWatchLogsDestinationSchema,
          'Enabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
            ),
          ),
          'KinesisFirehoseDestination?': KinesisFirehoseDestinationSchema,
          'MatchingEventTypes?': EventTypesSchema,
          'SnsDestination?': SnsDestinationSchema,
        }).describe('An object that defines a single event destination.'),
        'EventDestinationName?': type('string').describe(
          'A name that identifies the event destination.',
        ),
      })['~standard'],
    },
    response: { '~standard': CreateConfigurationSetEventDestinationResponseSchema['~standard'] },
  })

export const deleteV1SmsVoiceConfigurationSetsConfigurationSetNameHandler = defineHandler({
  param: { '~standard': type({ ConfigurationSetName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteConfigurationSetResponseSchema['~standard'] },
})

export const putV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler =
  defineHandler({
    param: {
      '~standard': type({ ConfigurationSetName: 'string', EventDestinationName: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'EventDestination?': type({
          'CloudWatchLogsDestination?': CloudWatchLogsDestinationSchema,
          'Enabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
            ),
          ),
          'KinesisFirehoseDestination?': KinesisFirehoseDestinationSchema,
          'MatchingEventTypes?': EventTypesSchema,
          'SnsDestination?': SnsDestinationSchema,
        }).describe('An object that defines a single event destination.'),
      })['~standard'],
    },
    response: { '~standard': UpdateConfigurationSetEventDestinationResponseSchema['~standard'] },
  })

export const deleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler =
  defineHandler({
    param: {
      '~standard': type({ ConfigurationSetName: 'string', EventDestinationName: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': DeleteConfigurationSetEventDestinationResponseSchema['~standard'] },
  })

export const postV1SmsVoiceVoiceMessageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CallerId?': type('string').describe(
        "The phone number that appears on recipients' devices when they receive the message.",
      ),
      'ConfigurationSetName?': type('string').describe(
        'The name of the configuration set that you want to use to send the message.',
      ),
      'Content?': type({
        'CallInstructionsMessage?': CallInstructionsMessageTypeSchema,
        'PlainTextMessage?': PlainTextMessageTypeSchema,
        'SSMLMessage?': SSMLMessageTypeSchema,
      }).describe(
        'An object that contains a voice message and information about the recipient that you want to send it to.',
      ),
      'DestinationPhoneNumber?': type('string').describe(
        'The phone number that you want to send the voice message to.',
      ),
      'OriginationPhoneNumber?': type('string').describe(
        "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
      ),
    })['~standard'],
  },
  response: { '~standard': SendVoiceMessageResponseSchema['~standard'] },
})
