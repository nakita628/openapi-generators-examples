import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.partial(v.object({ NextToken: v.string(), PageSize: v.string() }))),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sms-voice/configuration-sets',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          ConfigurationSetName: v.pipe(
            v.string(),
            v.description('The name that you want to give the configuration set.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations',
    sValidator('param', v.object({ ConfigurationSetName: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations',
    sValidator('param', v.object({ ConfigurationSetName: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName',
    sValidator('param', v.object({ ConfigurationSetName: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    sValidator(
      'param',
      v.object({ ConfigurationSetName: v.string(), EventDestinationName: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    sValidator(
      'param',
      v.object({ ConfigurationSetName: v.string(), EventDestinationName: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sms-voice/voice/message',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
