import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LimitExceededExceptionSchema,
  CreateConfigurationSetEventDestinationResponseSchema,
  EventDestinationNameSchema,
  KinesisFirehoseDestinationSchema,
  SNSDestinationSchema,
  ConfigurationSetDoesNotExistExceptionSchema,
  EventDestinationAlreadyExistsExceptionSchema,
  InvalidCloudWatchDestinationExceptionSchema,
  InvalidFirehoseDestinationExceptionSchema,
  InvalidSNSDestinationExceptionSchema,
  CloudWatchDimensionConfigurationSchema,
  EventTypeSchema,
} from '../components'

export const actionCreateConfigurationSetEventDestinationHandler = new Hono()
  .get(
    '/#Action=CreateConfigurationSetEventDestination',
    describeRoute({
      operationId: 'GET_CreateConfigurationSetEventDestination',
      description:
        '<p>Creates a configuration set event destination.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>An event destination is the AWS service to which Amazon SES publishes the email sending events associated with a configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateConfigurationSetEventDestinationResponseSchema) },
          },
        },
        '480': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(ConfigurationSetDoesNotExistExceptionSchema) },
          },
        },
        '481': {
          description: 'EventDestinationAlreadyExistsException',
          content: {
            'text/xml': { schema: resolver(EventDestinationAlreadyExistsExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidCloudWatchDestinationException',
          content: {
            'text/xml': { schema: resolver(InvalidCloudWatchDestinationExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidFirehoseDestinationException',
          content: { 'text/xml': { schema: resolver(InvalidFirehoseDestinationExceptionSchema) } },
        },
        '484': {
          description: 'InvalidSNSDestinationException',
          content: { 'text/xml': { schema: resolver(InvalidSNSDestinationExceptionSchema) } },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ConfigurationSetName: z.string(),
        EventDestination: z
          .object({
            Name: z.intersection(
              EventDestinationNameSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
                }),
            ),
            Enabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
                  }),
              )
              .exactOptional(),
            MatchingEventTypes: z.intersection(
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(EventTypeSchema),
              ),
              z
                .any()
                .meta({
                  description:
                    'The type of email sending events to publish to the event destination.',
                }),
            ),
            KinesisFirehoseDestination: z
              .intersection(
                KinesisFirehoseDestinationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
                  }),
              )
              .exactOptional(),
            CloudWatchDestination: z
              .intersection(
                z
                  .object({
                    DimensionConfigurations: z.intersection(
                      z.preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(CloudWatchDimensionConfigurationSchema),
                      ),
                      z
                        .any()
                        .meta({
                          description:
                            'A list of dimensions upon which to categorize your emails when you publish email sending events to Amazon CloudWatch.',
                        }),
                    ),
                  })
                  .meta({
                    description:
                      '<p>Contains information associated with an Amazon CloudWatch event destination to which email sending events are published.</p> <p>Event destinations, such as Amazon CloudWatch, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
                  }),
              )
              .exactOptional(),
            SNSDestination: z
              .intersection(
                SNSDestinationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
          }),
        Action: z.literal('CreateConfigurationSetEventDestination'),
        Version: z.literal('2010-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateConfigurationSetEventDestination',
    describeRoute({
      operationId: 'POST_CreateConfigurationSetEventDestination',
      description:
        '<p>Creates a configuration set event destination.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>An event destination is the AWS service to which Amazon SES publishes the email sending events associated with a configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateConfigurationSetEventDestinationResponseSchema) },
          },
        },
        '480': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(ConfigurationSetDoesNotExistExceptionSchema) },
          },
        },
        '481': {
          description: 'EventDestinationAlreadyExistsException',
          content: {
            'text/xml': { schema: resolver(EventDestinationAlreadyExistsExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidCloudWatchDestinationException',
          content: {
            'text/xml': { schema: resolver(InvalidCloudWatchDestinationExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidFirehoseDestinationException',
          content: { 'text/xml': { schema: resolver(InvalidFirehoseDestinationExceptionSchema) } },
        },
        '484': {
          description: 'InvalidSNSDestinationException',
          content: { 'text/xml': { schema: resolver(InvalidSNSDestinationExceptionSchema) } },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('CreateConfigurationSetEventDestination'),
        Version: z.literal('2010-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
