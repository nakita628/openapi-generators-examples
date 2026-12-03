import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  VerifiedAccessLogCloudWatchLogsDestinationOptionsSchema,
  VerifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema,
  VerifiedAccessLogS3DestinationOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessInstanceLoggingConfigurationRouter = t.router({
  getActionModifyVerifiedAccessInstanceLoggingConfiguration: t.procedure
    .input(
      type({
        VerifiedAccessInstanceId: 'string',
        AccessLogs: type({
          'S3?': type(VerifiedAccessLogS3DestinationOptionsSchema).and(
            type('unknown').describe('Sends Verified Access logs to Amazon S3.'),
          ),
          'CloudWatchLogs?': type(VerifiedAccessLogCloudWatchLogsDestinationOptionsSchema).and(
            type('unknown').describe('Sends Verified Access logs to CloudWatch Logs.'),
          ),
          'KinesisDataFirehose?': type(
            VerifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema,
          ).and(type('unknown').describe('Sends Verified Access logs to Kinesis.')),
        }).describe('Describes the destinations for Verified Access logs.'),
        'DryRun?': 'boolean',
        'ClientToken?': 'string',
        Action: "'ModifyVerifiedAccessInstanceLoggingConfiguration'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessInstanceLoggingConfiguration: t.procedure
    .input(
      type({
        Action: "'ModifyVerifiedAccessInstanceLoggingConfiguration'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
