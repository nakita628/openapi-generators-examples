import { t, type UnwrapSchema } from 'elysia'
import {
  BrokerAZDistributionSchema,
  BrokerEBSVolumeInfoSchema,
  BrokerLogsSchema,
  ConnectivityInfoSchema,
  EncryptionAtRestSchema,
  EncryptionInTransitSchema,
  PrometheusInfoSchema,
  PublicAccessSchema,
  SaslSchema,
  StorageInfoSchema,
  TlsSchema,
  UnauthenticatedSchema,
  VpcConnectivitySchema,
  BooleanSchema,
  IntegerSchema,
  ListOfStringSchema,
  LongSchema,
  StringSchema,
  StringMin5Max32Schema,
} from '../../components/schemas'

export const V1Model = {
  ListScramSecretsParams: t.Object({ clusterArn: t.String() }),
  ListScramSecretsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListScramSecretsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchAssociateScramSecretParams: t.Object({ clusterArn: t.String() }),
  BatchAssociateScramSecretHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchAssociateScramSecretBody: t.Object({
    secretArnList: t.Array(StringSchema, {
      description: '\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         ',
    }),
  }),
  BatchDisassociateScramSecretParams: t.Object({ clusterArn: t.String() }),
  BatchDisassociateScramSecretHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDisassociateScramSecretBody: t.Object({
    secretArnList: t.Array(StringSchema, {
      description: '\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         ',
    }),
  }),
  ListClustersQuery: t.Object({
    clusterNameFilter: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListClustersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateClusterBody: t.Object({
    brokerNodeGroupInfo: t.Object(
      {
        BrokerAZDistribution: t.Optional(t.Intersect([BrokerAZDistributionSchema, t.Unknown()])),
        ClientSubnets: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
        InstanceType: t.Optional(t.Intersect([StringMin5Max32Schema, t.Unknown()])),
        SecurityGroups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
        StorageInfo: t.Optional(t.Intersect([StorageInfoSchema, t.Unknown()])),
        ConnectivityInfo: t.Optional(t.Intersect([ConnectivityInfoSchema, t.Unknown()])),
        ZoneIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
      },
      {
        description:
          '\n            <p>Describes the setup to be used for Apache Kafka broker nodes in the cluster.</p>\n         ',
      },
    ),
    clientAuthentication: t.Optional(
      t.Object(
        {
          Sasl: t.Optional(t.Intersect([SaslSchema, t.Unknown()])),
          Tls: t.Optional(t.Intersect([TlsSchema, t.Unknown()])),
          Unauthenticated: t.Optional(t.Intersect([UnauthenticatedSchema, t.Unknown()])),
        },
        {
          description:
            '\n            <p>Includes all client authentication information.</p>\n         ',
        },
      ),
    ),
    clusterName: t.String({
      minLength: 1,
      maxLength: 64,
      description: '\n            <p>The name of the cluster.</p>\n         ',
    }),
    configurationInfo: t.Optional(
      t.Object(
        {
          Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Revision: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
        },
        {
          description:
            '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
        },
      ),
    ),
    encryptionInfo: t.Optional(
      t.Object(
        {
          EncryptionAtRest: t.Optional(t.Intersect([EncryptionAtRestSchema, t.Unknown()])),
          EncryptionInTransit: t.Optional(t.Intersect([EncryptionInTransitSchema, t.Unknown()])),
        },
        {
          description:
            '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
        },
      ),
    ),
    enhancedMonitoring: t.Optional(
      t.UnionEnum(['DEFAULT', 'PER_BROKER', 'PER_TOPIC_PER_BROKER', 'PER_TOPIC_PER_PARTITION'], {
        description:
          '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
        default: undefined,
      }),
    ),
    openMonitoring: t.Optional(
      t.Object(
        { Prometheus: t.Optional(t.Intersect([PrometheusInfoSchema, t.Unknown()])) },
        {
          description:
            '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
        },
      ),
    ),
    kafkaVersion: t.String({
      minLength: 1,
      maxLength: 128,
      description: '\n            <p>The version of Apache Kafka.</p>\n         ',
    }),
    loggingInfo: t.Optional(
      t.Object(
        { BrokerLogs: t.Optional(t.Intersect([BrokerLogsSchema, t.Unknown()])) },
        { description: '' },
      ),
    ),
    numberOfBrokerNodes: t.Integer({
      minimum: 1,
      maximum: 15,
      description: '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: '\n            <p>Create tags when creating the cluster.</p>\n         ',
      }),
    ),
    storageMode: t.Optional(
      t.UnionEnum(['LOCAL', 'TIERED'], {
        description: 'Controls storage mode for various supported storage tiers.',
        default: undefined,
      }),
    ),
  }),
  ListConfigurationsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigurationBody: t.Object({
    description: t.Optional(
      t.String({
        description: '\n            <p>The description of the configuration.</p>\n         ',
      }),
    ),
    kafkaVersions: t.Optional(
      t.Array(StringSchema, {
        description:
          '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
      }),
    ),
    name: t.String({
      description: '\n            <p>The name of the configuration.</p>\n         ',
    }),
    serverProperties: t.String({
      description:
        '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
    }),
  }),
  CreateVpcConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVpcConnectionBody: t.Object({
    targetClusterArn: t.String({
      description:
        '\n            <p>The cluster Amazon Resource Name (ARN) for the VPC connection.</p>\n         ',
    }),
    authentication: t.String({
      description: '\n            <p>The authentication type of VPC connection.</p>\n         ',
    }),
    vpcId: t.String({
      description: '\n            <p>The VPC ID of VPC connection.</p>\n         ',
    }),
    clientSubnets: t.Array(StringSchema, {
      description: '\n            <p>The list of client subnets.</p>\n         ',
    }),
    securityGroups: t.Array(StringSchema, {
      description: '\n            <p>The list of security groups.</p>\n         ',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: '\n            <p>A map of tags for the VPC connection.</p>\n         ',
      }),
    ),
  }),
  DescribeClusterParams: t.Object({ clusterArn: t.String() }),
  DescribeClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteClusterParams: t.Object({ clusterArn: t.String() }),
  DeleteClusterQuery: t.Object({ currentVersion: t.Optional(t.String()) }),
  DeleteClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetClusterPolicyParams: t.Object({ clusterArn: t.String() }),
  GetClusterPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutClusterPolicyParams: t.Object({ clusterArn: t.String() }),
  PutClusterPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutClusterPolicyBody: t.Object({
    currentVersion: t.Optional(
      t.String({ description: '\n            <p>The policy version.</p>\n         ' }),
    ),
    policy: t.String({ description: '\n            <p>The policy.</p>\n         ' }),
  }),
  DeleteClusterPolicyParams: t.Object({ clusterArn: t.String() }),
  DeleteClusterPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeConfigurationParams: t.Object({ arn: t.String() }),
  DescribeConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConfigurationParams: t.Object({ arn: t.String() }),
  UpdateConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConfigurationBody: t.Object({
    description: t.Optional(
      t.String({
        description:
          '\n            <p>The description of the configuration revision.</p>\n         ',
      }),
    ),
    serverProperties: t.String({
      description:
        '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
    }),
  }),
  DeleteConfigurationParams: t.Object({ arn: t.String() }),
  DeleteConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeVpcConnectionParams: t.Object({ arn: t.String() }),
  DescribeVpcConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteVpcConnectionParams: t.Object({ arn: t.String() }),
  DeleteVpcConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeClusterOperationParams: t.Object({ clusterOperationArn: t.String() }),
  DescribeClusterOperationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeConfigurationRevisionParams: t.Object({
    arn: t.String(),
    revision: t.Integer({ maximum: 9007199254740991 }),
  }),
  DescribeConfigurationRevisionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBootstrapBrokersParams: t.Object({ clusterArn: t.String() }),
  GetBootstrapBrokersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetCompatibleKafkaVersionsQuery: t.Object({ clusterArn: t.Optional(t.String()) }),
  GetCompatibleKafkaVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListClusterOperationsParams: t.Object({ clusterArn: t.String() }),
  ListClusterOperationsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListClusterOperationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListConfigurationRevisionsParams: t.Object({ arn: t.String() }),
  ListConfigurationRevisionsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListConfigurationRevisionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListKafkaVersionsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListKafkaVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListNodesParams: t.Object({ clusterArn: t.String() }),
  ListNodesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListNodesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTagsForResourceParams: t.Object({ resourceArn: t.String() }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceParams: t.Object({ resourceArn: t.String() }),
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceBody: t.Object({
    tags: t.Record(t.String(), StringSchema, {
      description: '\n            <p>The key-value pair for the resource tag.</p>\n         ',
    }),
  }),
  ListClientVpcConnectionsParams: t.Object({ clusterArn: t.String() }),
  ListClientVpcConnectionsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListClientVpcConnectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListVpcConnectionsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListVpcConnectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RejectClientVpcConnectionParams: t.Object({ clusterArn: t.String() }),
  RejectClientVpcConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RejectClientVpcConnectionBody: t.Object({
    vpcConnectionArn: t.String({
      description: '\n            <p>The VPC connection ARN.</p>\n         ',
    }),
  }),
  RebootBrokerParams: t.Object({ clusterArn: t.String() }),
  RebootBrokerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RebootBrokerBody: t.Object({
    brokerIds: t.Array(StringSchema, {
      description:
        '\n            <p>The list of broker IDs to be rebooted. The reboot-broker operation supports rebooting one broker at a time.</p>\n         ',
    }),
  }),
  UpdateBrokerCountParams: t.Object({ clusterArn: t.String() }),
  UpdateBrokerCountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBrokerCountBody: t.Object({
    currentVersion: t.String({
      description:
        '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
    }),
    targetNumberOfBrokerNodes: t.Integer({
      minimum: 1,
      maximum: 15,
      description:
        '\n            <p>The number of broker nodes that you want the cluster to have after this operation completes successfully.</p>\n         ',
    }),
  }),
  UpdateBrokerTypeParams: t.Object({ clusterArn: t.String() }),
  UpdateBrokerTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBrokerTypeBody: t.Object({
    currentVersion: t.String({
      description:
        '\n            <p>The cluster version that you want to change. After this operation completes successfully, the cluster will have a new version.</p>\n         ',
    }),
    targetInstanceType: t.String({
      description:
        '\n            <p>The Amazon MSK broker type that you want all of the brokers in this cluster to be.</p>\n         ',
    }),
  }),
  UpdateBrokerStorageParams: t.Object({ clusterArn: t.String() }),
  UpdateBrokerStorageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBrokerStorageBody: t.Object({
    currentVersion: t.String({
      description:
        '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
    }),
    targetBrokerEBSVolumeInfo: t.Array(BrokerEBSVolumeInfoSchema, {
      description:
        '\n            <p>Describes the target volume size and the ID of the broker to apply the update to.</p>\n         ',
    }),
  }),
  UpdateConnectivityParams: t.Object({ clusterArn: t.String() }),
  UpdateConnectivityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConnectivityBody: t.Object({
    connectivityInfo: t.Object(
      {
        PublicAccess: t.Optional(t.Intersect([PublicAccessSchema, t.Unknown()])),
        VpcConnectivity: t.Optional(t.Intersect([VpcConnectivitySchema, t.Unknown()])),
      },
      {
        description:
          '\n            <p>Information about the broker access configuration.</p>\n         ',
      },
    ),
    currentVersion: t.String({
      description:
        "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
    }),
  }),
  UpdateClusterConfigurationParams: t.Object({ clusterArn: t.String() }),
  UpdateClusterConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateClusterConfigurationBody: t.Object({
    configurationInfo: t.Object(
      {
        Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        Revision: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
      },
      {
        description:
          '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
      },
    ),
    currentVersion: t.String({
      description:
        '\n            <p>The version of the cluster that needs to be updated.</p>\n         ',
    }),
  }),
  UpdateClusterKafkaVersionParams: t.Object({ clusterArn: t.String() }),
  UpdateClusterKafkaVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateClusterKafkaVersionBody: t.Object({
    configurationInfo: t.Optional(
      t.Object(
        {
          Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Revision: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
        },
        {
          description:
            '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
        },
      ),
    ),
    currentVersion: t.String({
      description: '\n            <p>Current cluster version.</p>\n            ',
    }),
    targetKafkaVersion: t.String({
      description: '\n            <p>Target Kafka version.</p>\n            ',
    }),
  }),
  UpdateMonitoringParams: t.Object({ clusterArn: t.String() }),
  UpdateMonitoringHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMonitoringBody: t.Object({
    currentVersion: t.String({
      description:
        "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
    }),
    enhancedMonitoring: t.Optional(
      t.UnionEnum(['DEFAULT', 'PER_BROKER', 'PER_TOPIC_PER_BROKER', 'PER_TOPIC_PER_PARTITION'], {
        description:
          '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
        default: undefined,
      }),
    ),
    openMonitoring: t.Optional(
      t.Object(
        { Prometheus: t.Optional(t.Intersect([PrometheusInfoSchema, t.Unknown()])) },
        {
          description:
            '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
        },
      ),
    ),
    loggingInfo: t.Optional(
      t.Object(
        { BrokerLogs: t.Optional(t.Intersect([BrokerLogsSchema, t.Unknown()])) },
        { description: '' },
      ),
    ),
  }),
  UpdateSecurityParams: t.Object({ clusterArn: t.String() }),
  UpdateSecurityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSecurityBody: t.Object({
    clientAuthentication: t.Optional(
      t.Object(
        {
          Sasl: t.Optional(t.Intersect([SaslSchema, t.Unknown()])),
          Tls: t.Optional(t.Intersect([TlsSchema, t.Unknown()])),
          Unauthenticated: t.Optional(t.Intersect([UnauthenticatedSchema, t.Unknown()])),
        },
        {
          description:
            '\n            <p>Includes all client authentication information.</p>\n         ',
        },
      ),
    ),
    currentVersion: t.String({
      description:
        "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
    }),
    encryptionInfo: t.Optional(
      t.Object(
        {
          EncryptionAtRest: t.Optional(t.Intersect([EncryptionAtRestSchema, t.Unknown()])),
          EncryptionInTransit: t.Optional(t.Intersect([EncryptionInTransitSchema, t.Unknown()])),
        },
        {
          description:
            '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
        },
      ),
    ),
  }),
  UpdateStorageParams: t.Object({ clusterArn: t.String() }),
  UpdateStorageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateStorageBody: t.Object({
    currentVersion: t.String({
      description:
        '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
    }),
    provisionedThroughput: t.Optional(
      t.Object(
        {
          Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          VolumeThroughput: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        {
          description:
            '\n            <p>Contains information about provisioned throughput for EBS storage volumes attached to kafka broker nodes.</p>\n         ',
        },
      ),
    ),
    storageMode: t.Optional(
      t.UnionEnum(['LOCAL', 'TIERED'], {
        description: 'Controls storage mode for various supported storage tiers.',
        default: undefined,
      }),
    ),
    volumeSizeGB: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '\n            <p>size of the EBS volume to update.</p>\n         ',
      }),
    ),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
