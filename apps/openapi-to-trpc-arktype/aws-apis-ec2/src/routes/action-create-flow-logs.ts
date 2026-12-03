import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  DestinationFileFormatSchema,
  FlowLogResourceIdSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateFlowLogsRouter = t.router({
  getActionCreateFlowLogs: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'ClientToken?': 'string',
        'DeliverLogsPermissionArn?': 'string',
        'DeliverCrossAccountRole?': 'string',
        'LogGroupName?': 'string',
        ResourceId: type(type(FlowLogResourceIdSchema).and('unknown')).array(),
        ResourceType:
          "'VPC' | 'Subnet' | 'NetworkInterface' | 'TransitGateway' | 'TransitGatewayAttachment'",
        'TrafficType?': "'ACCEPT' | 'REJECT' | 'ALL'",
        'LogDestinationType?': "'cloud-watch-logs' | 's3' | 'kinesis-data-firehose'",
        'LogDestination?': 'string',
        'LogFormat?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'MaxAggregationInterval?': 'number.integer',
        'DestinationOptions?': type({
          'FileFormat?': type(DestinationFileFormatSchema).and(
            type('unknown').describe(
              'The format for the flow log. The default is <code>plain-text</code>.',
            ),
          ),
          'HiveCompatiblePartitions?': type(BooleanSchema).and(
            type('unknown').describe(
              'Indicates whether to use Hive-compatible prefixes for flow logs stored in Amazon S3. The default is <code>false</code>.',
            ),
          ),
          'PerHourPartition?': type(BooleanSchema).and(
            type('unknown').describe(
              'Indicates whether to partition the flow log per hour. This reduces the cost and response time for queries. The default is <code>false</code>.',
            ),
          ),
        }).describe('Describes the destination options for a flow log.'),
        Action: "'CreateFlowLogs'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateFlowLogs: t.procedure
    .input(type({ Action: "'CreateFlowLogs'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
