import { t, type UnwrapSchema } from 'elysia'
import {
  BrokerNodeGroupInfoSchema,
  ClientAuthenticationSchema,
  ConfigurationInfoSchema,
  EncryptionInfoSchema,
  EnhancedMonitoringSchema,
  LoggingInfoSchema,
  OpenMonitoringInfoSchema,
  ServerlessClientAuthenticationSchema,
  StorageModeSchema,
  IntegerMin1Max15Schema,
  ListOfVpcConfigSchema,
  StringSchema,
  StringMin1Max128Schema,
} from '../../components/schemas'

export const ApiModel = {
  ListClustersV2Query: t.Object({
    clusterNameFilter: t.Optional(t.String()),
    clusterTypeFilter: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListClustersV2Headers: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateClusterV2Headers: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateClusterV2Body: t.Object({
    clusterName: t.String({
      minLength: 1,
      maxLength: 64,
      description: '\n            <p>The name of the cluster.</p>\n         ',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          '\n            <p>A map of tags that you want the cluster to have.</p>\n         ',
      }),
    ),
    provisioned: t.Optional(
      t.Object(
        {
          BrokerNodeGroupInfo: t.Optional(t.Intersect([BrokerNodeGroupInfoSchema, t.Unknown()])),
          ClientAuthentication: t.Optional(t.Intersect([ClientAuthenticationSchema, t.Unknown()])),
          ConfigurationInfo: t.Optional(t.Intersect([ConfigurationInfoSchema, t.Unknown()])),
          EncryptionInfo: t.Optional(t.Intersect([EncryptionInfoSchema, t.Unknown()])),
          EnhancedMonitoring: t.Optional(t.Intersect([EnhancedMonitoringSchema, t.Unknown()])),
          OpenMonitoring: t.Optional(t.Intersect([OpenMonitoringInfoSchema, t.Unknown()])),
          KafkaVersion: t.Optional(t.Intersect([StringMin1Max128Schema, t.Unknown()])),
          LoggingInfo: t.Optional(t.Intersect([LoggingInfoSchema, t.Unknown()])),
          NumberOfBrokerNodes: t.Optional(t.Intersect([IntegerMin1Max15Schema, t.Unknown()])),
          StorageMode: t.Optional(t.Intersect([StorageModeSchema, t.Unknown()])),
        },
        { description: '\n            <p>Provisioned cluster request.</p>\n         ' },
      ),
    ),
    serverless: t.Optional(
      t.Object(
        {
          VpcConfigs: t.Optional(t.Intersect([ListOfVpcConfigSchema, t.Unknown()])),
          ClientAuthentication: t.Optional(
            t.Intersect([ServerlessClientAuthenticationSchema, t.Unknown()]),
          ),
        },
        { description: '\n            <p>Serverless cluster request.</p>\n         ' },
      ),
    ),
  }),
  DescribeClusterV2Params: t.Object({ clusterArn: t.String() }),
  DescribeClusterV2Headers: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeClusterOperationV2Params: t.Object({ clusterOperationArn: t.String() }),
  DescribeClusterOperationV2Headers: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListClusterOperationsV2Params: t.Object({ clusterArn: t.String() }),
  ListClusterOperationsV2Query: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListClusterOperationsV2Headers: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
