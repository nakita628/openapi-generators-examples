import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  DestinationFileFormatSchema,
  TagSpecificationSchema,
} from '../../components/schemas'

export const ActionCreateflowlogsModel = {
  GET_CreateFlowLogsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    DeliverLogsPermissionArn: t.Optional(t.String()),
    DeliverCrossAccountRole: t.Optional(t.String()),
    LogGroupName: t.Optional(t.String()),
    ResourceId: t.Array(t.String()),
    ResourceType: t.UnionEnum(
      ['VPC', 'Subnet', 'NetworkInterface', 'TransitGateway', 'TransitGatewayAttachment'],
      { default: undefined },
    ),
    TrafficType: t.Optional(t.UnionEnum(['ACCEPT', 'REJECT', 'ALL'], { default: undefined })),
    LogDestinationType: t.Optional(
      t.UnionEnum(['cloud-watch-logs', 's3', 'kinesis-data-firehose'], { default: undefined }),
    ),
    LogDestination: t.Optional(t.String()),
    LogFormat: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    MaxAggregationInterval: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DestinationOptions: t.Optional(
      t.ObjectString(
        {
          FileFormat: t.Optional(t.Intersect([DestinationFileFormatSchema, t.Unknown()])),
          HiveCompatiblePartitions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          PerHourPartition: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        { description: 'Describes the destination options for a flow log.' },
      ),
    ),
    Action: t.Literal('CreateFlowLogs'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateFlowLogsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateFlowLogsQuery: t.Object({
    Action: t.Literal('CreateFlowLogs'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateFlowLogsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateflowlogsModel = {
  [k in keyof typeof ActionCreateflowlogsModel]: UnwrapSchema<(typeof ActionCreateflowlogsModel)[k]>
}
