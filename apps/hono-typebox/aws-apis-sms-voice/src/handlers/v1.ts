import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CloudWatchLogsDestinationSchema,
  BooleanSchema,
  KinesisFirehoseDestinationSchema,
  EventTypesSchema,
  SnsDestinationSchema,
  CallInstructionsMessageTypeSchema,
  PlainTextMessageTypeSchema,
  SSMLMessageTypeSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/sms-voice/configuration-sets',
    tbValidator(
      'query',
      Type.Object({
        NextToken: Type.Optional(Type.String()),
        PageSize: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sms-voice/configuration-sets',
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        ConfigurationSetName: Type.Optional(
          Type.String({ description: 'The name that you want to give the configuration set.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations',
    tbValidator('param', Type.Object({ ConfigurationSetName: Type.String() })),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations',
    tbValidator('param', Type.Object({ ConfigurationSetName: Type.String() })),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName',
    tbValidator('param', Type.Object({ ConfigurationSetName: Type.String() })),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    tbValidator(
      'param',
      Type.Object({ ConfigurationSetName: Type.String(), EventDestinationName: Type.String() }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    tbValidator(
      'param',
      Type.Object({ ConfigurationSetName: Type.String(), EventDestinationName: Type.String() }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sms-voice/voice/message',
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
