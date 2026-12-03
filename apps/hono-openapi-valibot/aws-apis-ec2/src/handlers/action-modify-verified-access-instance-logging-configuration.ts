import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        VerifiedAccessInstanceId: v.string(),
        AccessLogs: v.pipe(
          v.partial(
            v.object({
              S3: v.intersect([
                v.pipe(
                  v.object({
                    Enabled: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.pipe(v.any(), v.description('Indicates whether logging is enabled.')),
                    ]),
                    BucketName: v.optional(
                      v.intersect([
                        StringSchema,
                        v.pipe(v.any(), v.description('The bucket name.')),
                      ]),
                    ),
                    Prefix: v.optional(
                      v.intersect([
                        StringSchema,
                        v.pipe(v.any(), v.description('The bucket prefix.')),
                      ]),
                    ),
                    BucketOwner: v.optional(
                      v.intersect([
                        StringSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The ID of the Amazon Web Services account that owns the Amazon S3 bucket.',
                          ),
                        ),
                      ]),
                    ),
                  }),
                  v.description('Options for Amazon S3 as a logging destination.'),
                ),
                v.pipe(v.any(), v.description('Sends Verified Access logs to Amazon S3.')),
              ]),
              CloudWatchLogs: v.intersect([
                v.pipe(
                  v.object({
                    Enabled: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.pipe(v.any(), v.description('Indicates whether logging is enabled.')),
                    ]),
                    LogGroup: v.optional(
                      v.intersect([
                        StringSchema,
                        v.pipe(v.any(), v.description('The ID of the CloudWatch Logs log group.')),
                      ]),
                    ),
                  }),
                  v.description('Options for CloudWatch Logs as a logging destination.'),
                ),
                v.pipe(v.any(), v.description('Sends Verified Access logs to CloudWatch Logs.')),
              ]),
              KinesisDataFirehose: v.intersect([
                v.pipe(
                  v.object({
                    Enabled: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.pipe(v.any(), v.description('Indicates whether logging is enabled.')),
                    ]),
                    DeliveryStream: v.optional(
                      v.intersect([
                        StringSchema,
                        v.pipe(v.any(), v.description('The ID of the delivery stream.')),
                      ]),
                    ),
                  }),
                  v.description('Describes Amazon Kinesis Data Firehose logging options.'),
                ),
                v.pipe(v.any(), v.description('Sends Verified Access logs to Kinesis.')),
              ]),
            }),
          ),
          v.description('Describes the destinations for Verified Access logs.'),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ClientToken: v.optional(v.string()),
        Action: v.literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
        Version: v.literal('2016-11-15'),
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
      v.object({
        Action: v.literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
        Version: v.literal('2016-11-15'),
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
