import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateConfigurationSetResponseSchema,
  TooManyRequestsExceptionSchema,
  BadRequestExceptionSchema,
  LimitExceededExceptionSchema,
  InternalServiceErrorExceptionSchema,
  AlreadyExistsExceptionSchema,
  CreateConfigurationSetEventDestinationResponseSchema,
  CloudWatchLogsDestinationSchema,
  BooleanSchema,
  KinesisFirehoseDestinationSchema,
  EventTypesSchema,
  SnsDestinationSchema,
  NotFoundExceptionSchema,
  DeleteConfigurationSetResponseSchema,
  DeleteConfigurationSetEventDestinationResponseSchema,
  GetConfigurationSetEventDestinationsResponseSchema,
  ListConfigurationSetsResponseSchema,
  SendVoiceMessageResponseSchema,
  CallInstructionsMessageTypeSchema,
  PlainTextMessageTypeSchema,
  SSMLMessageTypeSchema,
  UpdateConfigurationSetEventDestinationResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/sms-voice/configuration-sets',
    describeRoute({
      operationId: 'ListConfigurationSets',
      description:
        'List all of the configuration sets associated with your Amazon Pinpoint account in the current region.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListConfigurationSetsResponseSchema) },
          },
        },
        '480': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator('query', type({ 'NextToken?': 'string', 'PageSize?': 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sms-voice/configuration-sets',
    describeRoute({
      operationId: 'CreateConfigurationSet',
      description:
        'Create a new configuration set. After you create the configuration set, you can add one or more event destinations to it.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateConfigurationSetResponseSchema) },
          },
        },
        '480': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
        '484': {
          description: 'AlreadyExistsException',
          content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        'ConfigurationSetName?': type('string').describe(
          'The name that you want to give the configuration set.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations',
    describeRoute({
      operationId: 'GetConfigurationSetEventDestinations',
      description:
        'Obtain information about an event destination, including the types of events it reports, the Amazon Resource Name (ARN) of the destination, and the name of the event destination.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetConfigurationSetEventDestinationsResponseSchema),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator('param', type({ ConfigurationSetName: 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations',
    describeRoute({
      operationId: 'CreateConfigurationSetEventDestination',
      description: 'Create a new event destination in a configuration set.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(CreateConfigurationSetEventDestinationResponseSchema),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'AlreadyExistsException',
          content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
        },
      },
    }),
    validator('param', type({ ConfigurationSetName: 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName',
    describeRoute({
      operationId: 'DeleteConfigurationSet',
      description: 'Deletes an existing configuration set.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteConfigurationSetResponseSchema) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator('param', type({ ConfigurationSetName: 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    describeRoute({
      operationId: 'UpdateConfigurationSetEventDestination',
      description:
        'Update an event destination in a configuration set. An event destination is a location that you publish information about your voice calls to. For example, you can log an event to an Amazon CloudWatch destination when a call fails.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(UpdateConfigurationSetEventDestinationResponseSchema),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator('param', type({ ConfigurationSetName: 'string', EventDestinationName: 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    describeRoute({
      operationId: 'DeleteConfigurationSetEventDestination',
      description: 'Deletes an event destination in a configuration set.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DeleteConfigurationSetEventDestinationResponseSchema),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator('param', type({ ConfigurationSetName: 'string', EventDestinationName: 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sms-voice/voice/message',
    describeRoute({
      operationId: 'SendVoiceMessage',
      description: "Create a new voice message and send it to a recipient's phone number.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SendVoiceMessageResponseSchema) } },
        },
        '480': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
