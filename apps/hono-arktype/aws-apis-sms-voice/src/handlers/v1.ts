import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('query', type({ 'NextToken?': 'string', 'PageSize?': 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ ConfigurationSetName: 'string' })),
    sValidator(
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
    sValidator('param', type({ ConfigurationSetName: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ ConfigurationSetName: 'string' })),
    sValidator(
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
    sValidator('param', type({ ConfigurationSetName: 'string', EventDestinationName: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ ConfigurationSetName: 'string', EventDestinationName: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
