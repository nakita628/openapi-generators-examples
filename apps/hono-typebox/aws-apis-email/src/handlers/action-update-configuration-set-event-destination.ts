import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  EventDestinationNameSchema,
  EventTypesSchema,
  KinesisFirehoseDestinationSchema,
  CloudWatchDestinationSchema,
  SNSDestinationSchema,
} from '../components'

export const actionUpdateConfigurationSetEventDestinationHandler = new Hono()
  .get(
    '/#Action=UpdateConfigurationSetEventDestination',
    tbValidator(
      'query',
      Type.Object({
        ConfigurationSetName: Type.String(),
        EventDestination: Type.Object(
          {
            Name: Type.Intersect([
              EventDestinationNameSchema,
              Type.Any({
                description:
                  '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
              }),
            ]),
            Enabled: Type.Optional(
              Type.Intersect([
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
                Type.Any({
                  description:
                    'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
                }),
              ]),
            ),
            MatchingEventTypes: Type.Intersect([
              EventTypesSchema,
              Type.Any({
                description:
                  'The type of email sending events to publish to the event destination.',
              }),
            ]),
            KinesisFirehoseDestination: Type.Optional(
              Type.Intersect([
                KinesisFirehoseDestinationSchema,
                Type.Any({
                  description:
                    'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
                }),
              ]),
            ),
            CloudWatchDestination: Type.Optional(
              Type.Intersect([
                CloudWatchDestinationSchema,
                Type.Any({
                  description:
                    'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
                }),
              ]),
            ),
            SNSDestination: Type.Optional(
              Type.Intersect([
                SNSDestinationSchema,
                Type.Any({
                  description:
                    'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
                }),
              ]),
            ),
          },
          {
            description:
              '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
          },
        ),
        Action: Type.Literal('UpdateConfigurationSetEventDestination'),
        Version: Type.Literal('2010-12-01'),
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
    '/#Action=UpdateConfigurationSetEventDestination',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('UpdateConfigurationSetEventDestination'),
        Version: Type.Literal('2010-12-01'),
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
