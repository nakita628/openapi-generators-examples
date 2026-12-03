import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        VerifiedAccessInstanceId: z.string(),
        AccessLogs: z
          .object({
            S3: z
              .intersection(
                z
                  .object({
                    Enabled: z.intersection(
                      z.stringbool(),
                      z.any().meta({ description: 'Indicates whether logging is enabled.' }),
                    ),
                    BucketName: z
                      .intersection(StringSchema, z.any().meta({ description: 'The bucket name.' }))
                      .exactOptional(),
                    Prefix: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'The bucket prefix.' }),
                      )
                      .exactOptional(),
                    BucketOwner: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The ID of the Amazon Web Services account that owns the Amazon S3 bucket.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Options for Amazon S3 as a logging destination.' }),
                z.any().meta({ description: 'Sends Verified Access logs to Amazon S3.' }),
              )
              .exactOptional(),
            CloudWatchLogs: z
              .intersection(
                z
                  .object({
                    Enabled: z.intersection(
                      z.stringbool(),
                      z.any().meta({ description: 'Indicates whether logging is enabled.' }),
                    ),
                    LogGroup: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'The ID of the CloudWatch Logs log group.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Options for CloudWatch Logs as a logging destination.' }),
                z.any().meta({ description: 'Sends Verified Access logs to CloudWatch Logs.' }),
              )
              .exactOptional(),
            KinesisDataFirehose: z
              .intersection(
                z
                  .object({
                    Enabled: z.intersection(
                      z.stringbool(),
                      z.any().meta({ description: 'Indicates whether logging is enabled.' }),
                    ),
                    DeliveryStream: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'The ID of the delivery stream.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Describes Amazon Kinesis Data Firehose logging options.' }),
                z.any().meta({ description: 'Sends Verified Access logs to Kinesis.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the destinations for Verified Access logs.' }),
        DryRun: z.stringbool().exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
        Version: z.literal('2016-11-15'),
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
      z.object({
        Action: z.literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
        Version: z.literal('2016-11-15'),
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
