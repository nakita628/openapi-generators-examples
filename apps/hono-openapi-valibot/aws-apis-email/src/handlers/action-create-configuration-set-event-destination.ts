import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ConfigurationSetName: v.string(),
        EventDestination: v.pipe(
          v.object({
            Name: v.intersect([
              EventDestinationNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
                ),
              ),
            ]),
            Enabled: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
                  ),
                ),
              ]),
            ),
            MatchingEventTypes: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(EventTypeSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The type of email sending events to publish to the event destination.',
                ),
              ),
            ]),
            KinesisFirehoseDestination: v.optional(
              v.intersect([
                KinesisFirehoseDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
                  ),
                ),
              ]),
            ),
            CloudWatchDestination: v.optional(
              v.intersect([
                v.pipe(
                  v.object({
                    DimensionConfigurations: v.intersect([
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(CloudWatchDimensionConfigurationSchema),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'A list of dimensions upon which to categorize your emails when you publish email sending events to Amazon CloudWatch.',
                        ),
                      ),
                    ]),
                  }),
                  v.description(
                    '<p>Contains information associated with an Amazon CloudWatch event destination to which email sending events are published.</p> <p>Event destinations, such as Amazon CloudWatch, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
                  ),
                ),
              ]),
            ),
            SNSDestination: v.optional(
              v.intersect([
                SNSDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
        Action: v.literal('CreateConfigurationSetEventDestination'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    validator(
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
      v.object({
        Action: v.literal('CreateConfigurationSetEventDestination'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    validator(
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
