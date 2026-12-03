import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  ModifyVerifiedAccessInstanceLoggingConfigurationResultSchema,
} from '../components'

export const actionModifyVerifiedAccessInstanceLoggingConfigurationHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessInstanceLoggingConfiguration',
    describeRoute({
      operationId: 'GET_ModifyVerifiedAccessInstanceLoggingConfiguration',
      description:
        'Modifies the logging configuration for the specified Amazon Web Services Verified Access instance.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ModifyVerifiedAccessInstanceLoggingConfigurationResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        VerifiedAccessInstanceId: 'string',
        AccessLogs: type({
          'S3?': type(
            type({
              Enabled: type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(type('unknown').describe('Indicates whether logging is enabled.')),
              'BucketName?': type(StringSchema).and(type('unknown').describe('The bucket name.')),
              'Prefix?': type(StringSchema).and(type('unknown').describe('The bucket prefix.')),
              'BucketOwner?': type(StringSchema).and(
                type('unknown').describe(
                  'The ID of the Amazon Web Services account that owns the Amazon S3 bucket.',
                ),
              ),
            }).describe('Options for Amazon S3 as a logging destination.'),
          ).and(type('unknown').describe('Sends Verified Access logs to Amazon S3.')),
          'CloudWatchLogs?': type(
            type({
              Enabled: type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(type('unknown').describe('Indicates whether logging is enabled.')),
              'LogGroup?': type(StringSchema).and(
                type('unknown').describe('The ID of the CloudWatch Logs log group.'),
              ),
            }).describe('Options for CloudWatch Logs as a logging destination.'),
          ).and(type('unknown').describe('Sends Verified Access logs to CloudWatch Logs.')),
          'KinesisDataFirehose?': type(
            type({
              Enabled: type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(type('unknown').describe('Indicates whether logging is enabled.')),
              'DeliveryStream?': type(StringSchema).and(
                type('unknown').describe('The ID of the delivery stream.'),
              ),
            }).describe('Describes Amazon Kinesis Data Firehose logging options.'),
          ).and(type('unknown').describe('Sends Verified Access logs to Kinesis.')),
        }).describe('Describes the destinations for Verified Access logs.'),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ClientToken?': 'string',
        Action: "'ModifyVerifiedAccessInstanceLoggingConfiguration'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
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
    '/#Action=ModifyVerifiedAccessInstanceLoggingConfiguration',
    describeRoute({
      operationId: 'POST_ModifyVerifiedAccessInstanceLoggingConfiguration',
      description:
        'Modifies the logging configuration for the specified Amazon Web Services Verified Access instance.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ModifyVerifiedAccessInstanceLoggingConfigurationResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        Action: "'ModifyVerifiedAccessInstanceLoggingConfiguration'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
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
