import { Elysia, t } from 'elysia'
import {
  AmazonResourceNameSchema,
  CloudWatchDestinationSchema,
  CloudWatchDimensionConfigurationSchema,
  CloudWatchDimensionConfigurationsSchema,
  DefaultDimensionValueSchema,
  DimensionNameSchema,
  DimensionValueSourceSchema,
  EnabledSchema,
  EventDestinationNameSchema,
  EventTypeSchema,
  EventTypesSchema,
  KinesisFirehoseDestinationSchema,
  SNSDestinationSchema,
} from '../../components/schemas'
import { ActionUpdateconfigurationseteventdestinationModel } from './model'

export const actionUpdateconfigurationseteventdestination = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    CloudWatchDestination: CloudWatchDestinationSchema,
    CloudWatchDimensionConfiguration: CloudWatchDimensionConfigurationSchema,
    CloudWatchDimensionConfigurations: CloudWatchDimensionConfigurationsSchema,
    DefaultDimensionValue: DefaultDimensionValueSchema,
    DimensionName: DimensionNameSchema,
    DimensionValueSource: DimensionValueSourceSchema,
    Enabled: EnabledSchema,
    EventDestinationName: EventDestinationNameSchema,
    EventType: EventTypeSchema,
    EventTypes: EventTypesSchema,
    KinesisFirehoseDestination: KinesisFirehoseDestinationSchema,
    SNSDestination: SNSDestinationSchema,
  })
  .get('/#Action=UpdateConfigurationSetEventDestination', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdateconfigurationseteventdestinationModel.GET_UpdateConfigurationSetEventDestinationQuery,
    headers:
      ActionUpdateconfigurationseteventdestinationModel.GET_UpdateConfigurationSetEventDestinationHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the event destination of a configuration set. Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Monitoring Your Amazon SES Sending Activity</a> in the <i>Amazon SES Developer Guide.</i> </p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_UpdateConfigurationSetEventDestination',
    },
  })
  .post('/#Action=UpdateConfigurationSetEventDestination', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdateconfigurationseteventdestinationModel.POST_UpdateConfigurationSetEventDestinationQuery,
    headers:
      ActionUpdateconfigurationseteventdestinationModel.POST_UpdateConfigurationSetEventDestinationHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the event destination of a configuration set. Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Monitoring Your Amazon SES Sending Activity</a> in the <i>Amazon SES Developer Guide.</i> </p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_UpdateConfigurationSetEventDestination',
    },
  })
