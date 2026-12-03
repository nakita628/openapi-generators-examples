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
import { ActionCreateconfigurationseteventdestinationModel } from './model'

export const actionCreateconfigurationseteventdestination = new Elysia()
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
  .get('/#Action=CreateConfigurationSetEventDestination', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreateconfigurationseteventdestinationModel.GET_CreateConfigurationSetEventDestinationQuery,
    headers:
      ActionCreateconfigurationseteventdestinationModel.GET_CreateConfigurationSetEventDestinationHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a configuration set event destination.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>An event destination is the AWS service to which Amazon SES publishes the email sending events associated with a configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_CreateConfigurationSetEventDestination',
    },
  })
  .post('/#Action=CreateConfigurationSetEventDestination', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreateconfigurationseteventdestinationModel.POST_CreateConfigurationSetEventDestinationQuery,
    headers:
      ActionCreateconfigurationseteventdestinationModel.POST_CreateConfigurationSetEventDestinationHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a configuration set event destination.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>An event destination is the AWS service to which Amazon SES publishes the email sending events associated with a configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_CreateConfigurationSetEventDestination',
    },
  })
