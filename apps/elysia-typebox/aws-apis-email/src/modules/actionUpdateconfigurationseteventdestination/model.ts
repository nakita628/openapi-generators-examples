import { t, type UnwrapSchema } from 'elysia'
import {
  CloudWatchDestinationSchema,
  EnabledSchema,
  EventDestinationNameSchema,
  EventTypesSchema,
  KinesisFirehoseDestinationSchema,
  SNSDestinationSchema,
} from '../../components/schemas'

export const ActionUpdateconfigurationseteventdestinationModel = {
  GET_UpdateConfigurationSetEventDestinationQuery: t.Object({
    ConfigurationSetName: t.String(),
    EventDestination: t.ObjectString(
      {
        Name: t.Intersect([EventDestinationNameSchema, t.Unknown()]),
        Enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
        MatchingEventTypes: t.Intersect([EventTypesSchema, t.Unknown()]),
        KinesisFirehoseDestination: t.Optional(
          t.Intersect([KinesisFirehoseDestinationSchema, t.Unknown()]),
        ),
        CloudWatchDestination: t.Optional(t.Intersect([CloudWatchDestinationSchema, t.Unknown()])),
        SNSDestination: t.Optional(t.Intersect([SNSDestinationSchema, t.Unknown()])),
      },
      {
        description:
          '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
      },
    ),
    Action: t.Literal('UpdateConfigurationSetEventDestination'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_UpdateConfigurationSetEventDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateConfigurationSetEventDestinationQuery: t.Object({
    Action: t.Literal('UpdateConfigurationSetEventDestination'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_UpdateConfigurationSetEventDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateconfigurationseteventdestinationModel = {
  [k in keyof typeof ActionUpdateconfigurationseteventdestinationModel]: UnwrapSchema<
    (typeof ActionUpdateconfigurationseteventdestinationModel)[k]
  >
}
