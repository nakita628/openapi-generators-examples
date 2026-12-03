import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListConfigurationSetsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          NextToken: Type.Optional(Type.String()),
          PageSize: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateConfigurationSetResponseSchema)),
            },
          },
        },
        '480': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AlreadyExistsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ConfigurationSetName: Type.Optional(
            Type.String({ description: 'The name that you want to give the configuration set.' }),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(GetConfigurationSetEventDestinationsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ConfigurationSetName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(CreateConfigurationSetEventDestinationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AlreadyExistsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ConfigurationSetName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          EventDestination: Type.Optional(
            Type.Object(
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
            ),
          ),
          EventDestinationName: Type.Optional(
            Type.String({ description: 'A name that identifies the event destination.' }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteConfigurationSetResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ConfigurationSetName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(UpdateConfigurationSetEventDestinationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ ConfigurationSetName: Type.String(), EventDestinationName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          EventDestination: Type.Optional(
            Type.Object(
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
            ),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(DeleteConfigurationSetEventDestinationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ ConfigurationSetName: Type.String(), EventDestinationName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SendVoiceMessageResponseSchema)),
            },
          },
        },
        '480': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          CallerId: Type.Optional(
            Type.String({
              description:
                "The phone number that appears on recipients' devices when they receive the message.",
            }),
          ),
          ConfigurationSetName: Type.Optional(
            Type.String({
              description:
                'The name of the configuration set that you want to use to send the message.',
            }),
          ),
          Content: Type.Optional(
            Type.Object(
              {
                CallInstructionsMessage: Type.Optional(CallInstructionsMessageTypeSchema),
                PlainTextMessage: Type.Optional(PlainTextMessageTypeSchema),
                SSMLMessage: Type.Optional(SSMLMessageTypeSchema),
              },
              {
                description:
                  'An object that contains a voice message and information about the recipient that you want to send it to.',
              },
            ),
          ),
          DestinationPhoneNumber: Type.Optional(
            Type.String({
              description: 'The phone number that you want to send the voice message to.',
            }),
          ),
          OriginationPhoneNumber: Type.Optional(
            Type.String({
              description:
                "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
