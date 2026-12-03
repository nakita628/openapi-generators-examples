import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchAssociateScramSecretResponseSchema,
  BatchDisassociateScramSecretResponseSchema,
  BooleanSchema,
  BrokerAZDistributionSchema,
  BrokerEBSVolumeInfoSchema,
  BrokerLogsSchema,
  ConnectivityInfoSchema,
  CreateClusterResponseSchema,
  CreateConfigurationResponseSchema,
  CreateVpcConnectionResponseSchema,
  DeleteClusterPolicyResponseSchema,
  DeleteClusterResponseSchema,
  DeleteConfigurationResponseSchema,
  DeleteVpcConnectionResponseSchema,
  DescribeClusterOperationResponseSchema,
  DescribeClusterResponseSchema,
  DescribeConfigurationResponseSchema,
  DescribeConfigurationRevisionResponseSchema,
  DescribeVpcConnectionResponseSchema,
  EncryptionAtRestSchema,
  EncryptionInTransitSchema,
  GetBootstrapBrokersResponseSchema,
  GetClusterPolicyResponseSchema,
  GetCompatibleKafkaVersionsResponseSchema,
  IntegerSchema,
  ListClientVpcConnectionsResponseSchema,
  ListClusterOperationsResponseSchema,
  ListClustersResponseSchema,
  ListConfigurationRevisionsResponseSchema,
  ListConfigurationsResponseSchema,
  ListKafkaVersionsResponseSchema,
  ListNodesResponseSchema,
  ListOfStringSchema,
  ListScramSecretsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListVpcConnectionsResponseSchema,
  LongSchema,
  PrometheusInfoSchema,
  PublicAccessSchema,
  PutClusterPolicyResponseSchema,
  RebootBrokerResponseSchema,
  RejectClientVpcConnectionResponseSchema,
  SaslSchema,
  StorageInfoSchema,
  StringMin5Max32Schema,
  StringSchema,
  TlsSchema,
  UnauthenticatedSchema,
  UpdateBrokerCountResponseSchema,
  UpdateBrokerStorageResponseSchema,
  UpdateBrokerTypeResponseSchema,
  UpdateClusterConfigurationResponseSchema,
  UpdateClusterKafkaVersionResponseSchema,
  UpdateConfigurationResponseSchema,
  UpdateConnectivityResponseSchema,
  UpdateMonitoringResponseSchema,
  UpdateSecurityResponseSchema,
  UpdateStorageResponseSchema,
  VpcConnectivitySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ClustersClusterArnScramSecrets: t.procedure
    .input(
      type({
        clusterArn: 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListScramSecretsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterArnScramSecrets: t.procedure
    .input(
      type({
        clusterArn: 'string',
        secretArnList: type(StringSchema)
          .array()
          .describe('\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         '),
      }),
    )
    .output(BatchAssociateScramSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ClustersClusterArnScramSecrets: t.procedure
    .input(
      type({
        clusterArn: 'string',
        secretArnList: type(StringSchema)
          .array()
          .describe('\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         '),
      }),
    )
    .output(BatchDisassociateScramSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Clusters: t.procedure
    .input(
      type({
        'clusterNameFilter?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListClustersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Clusters: t.procedure
    .input(
      type({
        brokerNodeGroupInfo: type({
          'BrokerAZDistribution?': type(BrokerAZDistributionSchema).and(
            type('unknown').describe(
              "\n            <p>The distribution of broker nodes across Availability Zones. This is an optional parameter. If you don't specify it, Amazon MSK gives it the value DEFAULT. You can also explicitly set this parameter to the value DEFAULT. No other values are currently allowed.</p>\n         <p>Amazon MSK distributes the broker nodes evenly across the Availability Zones that correspond to the subnets you provide when you create the cluster.</p>\n         ",
            ),
          ),
          'ClientSubnets?': type(ListOfStringSchema).and(
            type('unknown').describe(
              "\n            <p>The list of subnets to connect to in the client virtual private cloud (VPC). AWS creates elastic network interfaces inside these subnets. Client applications use elastic network interfaces to produce and consume data. Client subnets can't occupy the Availability Zone with ID use use1-az3.</p>\n         ",
            ),
          ),
          'InstanceType?': type(StringMin5Max32Schema).and(
            type('unknown').describe(
              '\n            <p>The type of Amazon EC2 instances to use for Apache Kafka brokers. The following instance types are allowed: kafka.m5.large, kafka.m5.xlarge, kafka.m5.2xlarge,\nkafka.m5.4xlarge, kafka.m5.12xlarge, and kafka.m5.24xlarge.</p>\n         ',
            ),
          ),
          'SecurityGroups?': type(ListOfStringSchema).and(
            type('unknown').describe(
              "\n            <p>The AWS security groups to associate with the elastic network interfaces in order to specify who can connect to and communicate with the Amazon MSK cluster. If you don't specify a security group, Amazon MSK uses the default security group associated with the VPC.</p>\n         ",
            ),
          ),
          'StorageInfo?': type(StorageInfoSchema).and(
            type('unknown').describe(
              '\n            <p>Contains information about storage volumes attached to MSK broker nodes.</p>\n         ',
            ),
          ),
          'ConnectivityInfo?': type(ConnectivityInfoSchema).and(
            type('unknown').describe(
              '\n            <p>Information about the broker access configuration.</p>\n         ',
            ),
          ),
          'ZoneIds?': type(ListOfStringSchema).and(
            type('unknown').describe(
              '\n            <p>The list of zoneIds for the cluster in the virtual private cloud (VPC).</p>\n         ',
            ),
          ),
        }).describe(
          '\n            <p>Describes the setup to be used for Apache Kafka broker nodes in the cluster.</p>\n         ',
        ),
        'clientAuthentication?': type({
          'Sasl?': type(SaslSchema).and(
            type('unknown').describe(
              '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
            ),
          ),
          'Tls?': type(TlsSchema).and(
            type('unknown').describe(
              '\n            <p>Details for ClientAuthentication using TLS.</p>\n         ',
            ),
          ),
          'Unauthenticated?': type(UnauthenticatedSchema).and(
            type('unknown').describe(
              '\n            <p>Contains information about unauthenticated traffic to the cluster.</p>\n         ',
            ),
          ),
        }).describe(
          '\n            <p>Includes all client authentication information.</p>\n         ',
        ),
        clusterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('\n            <p>The name of the cluster.</p>\n         '),
        'configurationInfo?': type({
          'Arn?': type(StringSchema).and(
            type('unknown').describe(
              '\n            <p>ARN of the configuration to use.</p>\n         ',
            ),
          ),
          'Revision?': type(LongSchema).and(
            type('unknown').describe(
              '\n            <p>The revision of the configuration to use.</p>\n         ',
            ),
          ),
        }).describe(
          '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
        ),
        'encryptionInfo?': type({
          'EncryptionAtRest?': type(EncryptionAtRestSchema).and(
            type('unknown').describe(
              '\n            <p>The data-volume encryption details.</p>\n         ',
            ),
          ),
          'EncryptionInTransit?': type(EncryptionInTransitSchema).and(
            type('unknown').describe(
              '\n            <p>The details for encryption in transit.</p>\n         ',
            ),
          ),
        }).describe(
          '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
        ),
        'enhancedMonitoring?': type(
          "'DEFAULT' | 'PER_BROKER' | 'PER_TOPIC_PER_BROKER' | 'PER_TOPIC_PER_PARTITION'",
        ).describe(
          '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
        ),
        'openMonitoring?': type({
          'Prometheus?': type(PrometheusInfoSchema).and(
            type('unknown').describe('\n            <p>Prometheus settings.</p>\n         '),
          ),
        }).describe('\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         '),
        kafkaVersion: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('\n            <p>The version of Apache Kafka.</p>\n         '),
        'loggingInfo?': type({ 'BrokerLogs?': type(BrokerLogsSchema).and('unknown') }).describe(''),
        numberOfBrokerNodes: type('number.integer >= 1 & number.integer <= 15').describe(
          '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
        ),
        'tags?': type({ '[string]': StringSchema }).describe(
          '\n            <p>Create tags when creating the cluster.</p>\n         ',
        ),
        'storageMode?': type("'LOCAL' | 'TIERED'").describe(
          'Controls storage mode for various supported storage tiers.',
        ),
      }),
    )
    .output(CreateClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Configurations: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Configurations: t.procedure
    .input(
      type({
        'description?': type('string').describe(
          '\n            <p>The description of the configuration.</p>\n         ',
        ),
        'kafkaVersions?': type(StringSchema)
          .array()
          .describe(
            '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
          ),
        name: type('string').describe(
          '\n            <p>The name of the configuration.</p>\n         ',
        ),
        serverProperties: type('string').describe(
          '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
        ),
      }),
    )
    .output(CreateConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VpcConnection: t.procedure
    .input(
      type({
        targetClusterArn: type('string').describe(
          '\n            <p>The cluster Amazon Resource Name (ARN) for the VPC connection.</p>\n         ',
        ),
        authentication: type('string').describe(
          '\n            <p>The authentication type of VPC connection.</p>\n         ',
        ),
        vpcId: type('string').describe(
          '\n            <p>The VPC ID of VPC connection.</p>\n         ',
        ),
        clientSubnets: type(StringSchema)
          .array()
          .describe('\n            <p>The list of client subnets.</p>\n         '),
        securityGroups: type(StringSchema)
          .array()
          .describe('\n            <p>The list of security groups.</p>\n         '),
        'tags?': type({ '[string]': StringSchema }).describe(
          '\n            <p>A map of tags for the VPC connection.</p>\n         ',
        ),
      }),
    )
    .output(CreateVpcConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArn: t.procedure
    .input(type({ clusterArn: 'string' }))
    .output(DescribeClusterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterArn: t.procedure
    .input(type({ clusterArn: 'string', 'currentVersion?': 'string' }))
    .output(DeleteClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnPolicy: t.procedure
    .input(type({ clusterArn: 'string' }))
    .output(GetClusterPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnPolicy: t.procedure
    .input(
      type({
        clusterArn: 'string',
        'currentVersion?': type('string').describe(
          '\n            <p>The policy version.</p>\n         ',
        ),
        policy: type('string').describe('\n            <p>The policy.</p>\n         '),
      }),
    )
    .output(PutClusterPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterArnPolicy: t.procedure
    .input(type({ clusterArn: 'string' }))
    .output(DeleteClusterPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurationsArn: t.procedure
    .input(type({ arn: 'string' }))
    .output(DescribeConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConfigurationsArn: t.procedure
    .input(
      type({
        arn: 'string',
        'description?': type('string').describe(
          '\n            <p>The description of the configuration revision.</p>\n         ',
        ),
        serverProperties: type('string').describe(
          '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
        ),
      }),
    )
    .output(UpdateConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConfigurationsArn: t.procedure
    .input(type({ arn: 'string' }))
    .output(DeleteConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VpcConnectionArn: t.procedure
    .input(type({ arn: 'string' }))
    .output(DescribeVpcConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VpcConnectionArn: t.procedure
    .input(type({ arn: 'string' }))
    .output(DeleteVpcConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OperationsClusterOperationArn: t.procedure
    .input(type({ clusterOperationArn: 'string' }))
    .output(DescribeClusterOperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurationsArnRevisionsRevision: t.procedure
    .input(type({ arn: 'string', revision: 'number.integer' }))
    .output(DescribeConfigurationRevisionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnBootstrapBrokers: t.procedure
    .input(type({ clusterArn: 'string' }))
    .output(GetBootstrapBrokersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompatibleKafkaVersions: t.procedure
    .input(type({ 'clusterArn?': 'string' }))
    .output(GetCompatibleKafkaVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnOperations: t.procedure
    .input(
      type({
        clusterArn: 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListClusterOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurationsArnRevisions: t.procedure
    .input(
      type({
        arn: 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListConfigurationRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KafkaVersions: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListKafkaVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnNodes: t.procedure
    .input(
      type({
        clusterArn: 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListNodesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TagsResourceArn: t.procedure
    .input(type({ resourceArn: 'string' }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsResourceArn: t.procedure
    .input(
      type({
        resourceArn: 'string',
        tags: type({ '[string]': StringSchema }).describe(
          '\n            <p>The key-value pair for the resource tag.</p>\n         ',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnClientVpcConnections: t.procedure
    .input(
      type({
        clusterArn: 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListClientVpcConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VpcConnections: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListVpcConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnClientVpcConnection: t.procedure
    .input(
      type({
        clusterArn: 'string',
        vpcConnectionArn: type('string').describe(
          '\n            <p>The VPC connection ARN.</p>\n         ',
        ),
      }),
    )
    .output(RejectClientVpcConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnRebootBroker: t.procedure
    .input(
      type({
        clusterArn: 'string',
        brokerIds: type(StringSchema)
          .array()
          .describe(
            '\n            <p>The list of broker IDs to be rebooted. The reboot-broker operation supports rebooting one broker at a time.</p>\n         ',
          ),
      }),
    )
    .output(RebootBrokerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TagsResourceArnTagKeys: t.procedure
    .input(type({ resourceArn: 'string', tagKeys: type(StringSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnNodesCount: t.procedure
    .input(
      type({
        clusterArn: 'string',
        currentVersion: type('string').describe(
          '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
        ),
        targetNumberOfBrokerNodes: type('number.integer >= 1 & number.integer <= 15').describe(
          '\n            <p>The number of broker nodes that you want the cluster to have after this operation completes successfully.</p>\n         ',
        ),
      }),
    )
    .output(UpdateBrokerCountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnNodesType: t.procedure
    .input(
      type({
        clusterArn: 'string',
        currentVersion: type('string').describe(
          '\n            <p>The cluster version that you want to change. After this operation completes successfully, the cluster will have a new version.</p>\n         ',
        ),
        targetInstanceType: type('string').describe(
          '\n            <p>The Amazon MSK broker type that you want all of the brokers in this cluster to be.</p>\n         ',
        ),
      }),
    )
    .output(UpdateBrokerTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnNodesStorage: t.procedure
    .input(
      type({
        clusterArn: 'string',
        currentVersion: type('string').describe(
          '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
        ),
        targetBrokerEBSVolumeInfo: type(BrokerEBSVolumeInfoSchema)
          .array()
          .describe(
            '\n            <p>Describes the target volume size and the ID of the broker to apply the update to.</p>\n         ',
          ),
      }),
    )
    .output(UpdateBrokerStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnConnectivity: t.procedure
    .input(
      type({
        clusterArn: 'string',
        connectivityInfo: type({
          'PublicAccess?': type(PublicAccessSchema).and(
            type('unknown').describe(
              '\n            <p>Public access control for brokers.</p>\n         ',
            ),
          ),
          'VpcConnectivity?': type(VpcConnectivitySchema).and(
            type('unknown').describe(
              '\n            <p>VPC connectivity access control for brokers.</p>\n         ',
            ),
          ),
        }).describe(
          '\n            <p>Information about the broker access configuration.</p>\n         ',
        ),
        currentVersion: type('string').describe(
          "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
        ),
      }),
    )
    .output(UpdateConnectivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnConfiguration: t.procedure
    .input(
      type({
        clusterArn: 'string',
        configurationInfo: type({
          'Arn?': type(StringSchema).and(
            type('unknown').describe(
              '\n            <p>ARN of the configuration to use.</p>\n         ',
            ),
          ),
          'Revision?': type(LongSchema).and(
            type('unknown').describe(
              '\n            <p>The revision of the configuration to use.</p>\n         ',
            ),
          ),
        }).describe(
          '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
        ),
        currentVersion: type('string').describe(
          '\n            <p>The version of the cluster that needs to be updated.</p>\n         ',
        ),
      }),
    )
    .output(UpdateClusterConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnVersion: t.procedure
    .input(
      type({
        clusterArn: 'string',
        'configurationInfo?': type({
          'Arn?': type(StringSchema).and(
            type('unknown').describe(
              '\n            <p>ARN of the configuration to use.</p>\n         ',
            ),
          ),
          'Revision?': type(LongSchema).and(
            type('unknown').describe(
              '\n            <p>The revision of the configuration to use.</p>\n         ',
            ),
          ),
        }).describe(
          '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
        ),
        currentVersion: type('string').describe(
          '\n            <p>Current cluster version.</p>\n            ',
        ),
        targetKafkaVersion: type('string').describe(
          '\n            <p>Target Kafka version.</p>\n            ',
        ),
      }),
    )
    .output(UpdateClusterKafkaVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnMonitoring: t.procedure
    .input(
      type({
        clusterArn: 'string',
        currentVersion: type('string').describe(
          "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
        ),
        'enhancedMonitoring?': type(
          "'DEFAULT' | 'PER_BROKER' | 'PER_TOPIC_PER_BROKER' | 'PER_TOPIC_PER_PARTITION'",
        ).describe(
          '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
        ),
        'openMonitoring?': type({
          'Prometheus?': type(PrometheusInfoSchema).and(
            type('unknown').describe('\n            <p>Prometheus settings.</p>\n         '),
          ),
        }).describe('\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         '),
        'loggingInfo?': type({ 'BrokerLogs?': type(BrokerLogsSchema).and('unknown') }).describe(''),
      }),
    )
    .output(UpdateMonitoringResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ClustersClusterArnSecurity: t.procedure
    .input(
      type({
        clusterArn: 'string',
        'clientAuthentication?': type({
          'Sasl?': type(SaslSchema).and(
            type('unknown').describe(
              '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
            ),
          ),
          'Tls?': type(TlsSchema).and(
            type('unknown').describe(
              '\n            <p>Details for ClientAuthentication using TLS.</p>\n         ',
            ),
          ),
          'Unauthenticated?': type(UnauthenticatedSchema).and(
            type('unknown').describe(
              '\n            <p>Contains information about unauthenticated traffic to the cluster.</p>\n         ',
            ),
          ),
        }).describe(
          '\n            <p>Includes all client authentication information.</p>\n         ',
        ),
        currentVersion: type('string').describe(
          "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
        ),
        'encryptionInfo?': type({
          'EncryptionAtRest?': type(EncryptionAtRestSchema).and(
            type('unknown').describe(
              '\n            <p>The data-volume encryption details.</p>\n         ',
            ),
          ),
          'EncryptionInTransit?': type(EncryptionInTransitSchema).and(
            type('unknown').describe(
              '\n            <p>The details for encryption in transit.</p>\n         ',
            ),
          ),
        }).describe(
          '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
        ),
      }),
    )
    .output(UpdateSecurityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnStorage: t.procedure
    .input(
      type({
        clusterArn: 'string',
        currentVersion: type('string').describe(
          '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
        ),
        'provisionedThroughput?': type({
          'Enabled?': type(BooleanSchema).and(
            type('unknown').describe(
              '\n            <p>Provisioned throughput is enabled or not.</p>\n         ',
            ),
          ),
          'VolumeThroughput?': type(IntegerSchema).and(
            type('unknown').describe(
              '\n            <p>Throughput value of the EBS volumes for the data drive on each kafka broker node in MiB per second.</p>\n         ',
            ),
          ),
        }).describe(
          '\n            <p>Contains information about provisioned throughput for EBS storage volumes attached to kafka broker nodes.</p>\n         ',
        ),
        'storageMode?': type("'LOCAL' | 'TIERED'").describe(
          'Controls storage mode for various supported storage tiers.',
        ),
        'volumeSizeGB?': type('number.integer').describe(
          '\n            <p>size of the EBS volume to update.</p>\n         ',
        ),
      }),
    )
    .output(UpdateStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
