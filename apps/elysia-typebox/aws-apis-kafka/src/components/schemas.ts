import { t } from 'elysia'

export const StringSchema = t.String()

export const UnprocessedScramSecretSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>Error info for scram secret associate/disassociate failure.</p>\n         ',
  },
)

export const ListOfUnprocessedScramSecretSchema = t.Array(UnprocessedScramSecretSchema)

export const BatchAssociateScramSecretResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  UnprocessedScramSecrets: t.Optional(
    t.Intersect([ListOfUnprocessedScramSecretSchema, t.Unknown()]),
  ),
})

export const BadRequestExceptionSchema = t.Unknown()

export const UnauthorizedExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const ClusterStateSchema = t.UnionEnum(
  [
    'ACTIVE',
    'CREATING',
    'DELETING',
    'FAILED',
    'HEALING',
    'MAINTENANCE',
    'REBOOTING_BROKER',
    'UPDATING',
  ],
  {
    description: '\n            <p>The state of the Apache Kafka cluster.</p>\n         ',
    default: undefined,
  },
)

export const CreateClusterResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClusterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([ClusterStateSchema, t.Unknown()])),
})

export const BrokerAZDistributionSchema = t.Literal('DEFAULT', {
  description:
    "\n            <p>The distribution of broker nodes across Availability Zones. This is an optional parameter. If you don't specify it, Amazon MSK gives it the value DEFAULT. You can also explicitly set this parameter to the value DEFAULT. No other values are currently allowed.</p>\n         <p>Amazon MSK distributes the broker nodes evenly across the Availability Zones that correspond to the subnets you provide when you create the cluster.</p>\n         ",
})

export const ListOfStringSchema = t.Array(StringSchema)

export const StringMin5Max32Schema = t.String({ minLength: 5, maxLength: 32 })

export const BooleanSchema = t.Boolean()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ProvisionedThroughputSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VolumeThroughput: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>Contains information about provisioned throughput for EBS storage volumes attached to kafka broker nodes.</p>\n         ',
  },
)

export const IntegerMin1Max16384Schema = t.Integer({ minimum: 1, maximum: 16384 })

export const EBSStorageInfoSchema = t.Object(
  {
    ProvisionedThroughput: t.Optional(t.Intersect([ProvisionedThroughputSchema, t.Unknown()])),
    VolumeSize: t.Optional(t.Intersect([IntegerMin1Max16384Schema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>Contains information about the EBS storage volumes attached to Apache Kafka broker nodes.</p>\n         ',
  },
)

export const StorageInfoSchema = t.Object(
  { EbsStorageInfo: t.Optional(t.Intersect([EBSStorageInfoSchema, t.Unknown()])) },
  {
    description:
      '\n            <p>Contains information about storage volumes attached to MSK broker nodes.</p>\n         ',
  },
)

export const PublicAccessSchema = t.Object(
  { Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Public access control for brokers.' },
)

export const VpcConnectivityScramSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      '\n            <p>Details for SASL/SCRAM client authentication for VPC connectivity.</p>\n         ',
  },
)

export const VpcConnectivityIamSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      '\n            <p>Details for IAM access control for VPC connectivity.</p>\n         ',
  },
)

export const VpcConnectivitySaslSchema = t.Object(
  {
    Scram: t.Optional(t.Intersect([VpcConnectivityScramSchema, t.Unknown()])),
    Iam: t.Optional(t.Intersect([VpcConnectivityIamSchema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>Details for SASL client authentication for VPC connectivity.</p>\n         ',
  },
)

export const VpcConnectivityTlsSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      '\n            <p>Details for TLS client authentication for VPC connectivity.</p>\n         ',
  },
)

export const VpcConnectivityClientAuthenticationSchema = t.Object(
  {
    Sasl: t.Optional(t.Intersect([VpcConnectivitySaslSchema, t.Unknown()])),
    Tls: t.Optional(t.Intersect([VpcConnectivityTlsSchema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>Includes all client authentication information for VPC connectivity.</p>\n         ',
  },
)

export const VpcConnectivitySchema = t.Object(
  {
    ClientAuthentication: t.Optional(
      t.Intersect([VpcConnectivityClientAuthenticationSchema, t.Unknown()]),
    ),
  },
  { description: 'VPC connectivity access control for brokers.' },
)

export const ConnectivityInfoSchema = t.Object(
  {
    PublicAccess: t.Optional(t.Intersect([PublicAccessSchema, t.Unknown()])),
    VpcConnectivity: t.Optional(t.Intersect([VpcConnectivitySchema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>Information about the broker access configuration.</p>\n         ',
  },
)

export const ScramSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: '\n            <p>Details for SASL/SCRAM client authentication.</p>\n         ' },
)

export const IamSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: '\n            <p>Details for IAM access control.</p>\n         ' },
)

export const SaslSchema = t.Object(
  {
    Scram: t.Optional(t.Intersect([ScramSchema, t.Unknown()])),
    Iam: t.Optional(t.Intersect([IamSchema, t.Unknown()])),
  },
  { description: '\n            <p>Details for client authentication using SASL.</p>\n         ' },
)

export const TlsSchema = t.Object(
  {
    CertificateAuthorityArnList: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: '\n            <p>Details for client authentication using TLS.</p>\n         ' },
)

export const UnauthenticatedSchema = t.Object({
  Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const EncryptionAtRestSchema = t.Object(
  { DataVolumeKMSKeyId: t.Intersect([StringSchema, t.Unknown()]) },
  { description: '\n            <p>The data-volume encryption details.</p>\n         ' },
)

export const ClientBrokerSchema = t.UnionEnum(['TLS', 'TLS_PLAINTEXT', 'PLAINTEXT'], {
  description: '\n            <p>Client-broker encryption in transit setting.</p>\n         ',
  default: undefined,
})

export const EncryptionInTransitSchema = t.Object(
  {
    ClientBroker: t.Optional(t.Intersect([ClientBrokerSchema, t.Unknown()])),
    InCluster: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: '\n            <p>The settings for encrypting data in transit.</p>\n         ' },
)

export const JmxExporterInfoSchema = t.Object(
  { EnabledInBroker: t.Intersect([BooleanSchema, t.Unknown()]) },
  {
    description:
      '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
  },
)

export const NodeExporterInfoSchema = t.Object(
  { EnabledInBroker: t.Intersect([BooleanSchema, t.Unknown()]) },
  {
    description:
      '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
  },
)

export const PrometheusInfoSchema = t.Object(
  {
    JmxExporter: t.Optional(t.Intersect([JmxExporterInfoSchema, t.Unknown()])),
    NodeExporter: t.Optional(t.Intersect([NodeExporterInfoSchema, t.Unknown()])),
  },
  { description: '\n            <p>Prometheus settings.</p>\n         ' },
)

export const CloudWatchLogsSchema = t.Object({
  Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
  LogGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FirehoseSchema = t.Object({
  DeliveryStream: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
})

export const S3Schema = t.Object({
  Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
  Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BrokerLogsSchema = t.Object({
  CloudWatchLogs: t.Optional(t.Intersect([CloudWatchLogsSchema, t.Unknown()])),
  Firehose: t.Optional(t.Intersect([FirehoseSchema, t.Unknown()])),
  S3: t.Optional(t.Intersect([S3Schema, t.Unknown()])),
})

export const ConflictExceptionSchema = t.Unknown()

export const ClusterTypeSchema = t.UnionEnum(['PROVISIONED', 'SERVERLESS'], {
  description: '\n            <p>The type of cluster.</p>\n         ',
  default: undefined,
})

export const CreateClusterV2ResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClusterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([ClusterStateSchema, t.Unknown()])),
  ClusterType: t.Optional(t.Intersect([ClusterTypeSchema, t.Unknown()])),
})

export const BrokerNodeGroupInfoSchema = t.Object(
  {
    BrokerAZDistribution: t.Optional(t.Intersect([BrokerAZDistributionSchema, t.Unknown()])),
    ClientSubnets: t.Intersect([ListOfStringSchema, t.Unknown()]),
    InstanceType: t.Intersect([StringMin5Max32Schema, t.Unknown()]),
    SecurityGroups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    StorageInfo: t.Optional(t.Intersect([StorageInfoSchema, t.Unknown()])),
    ConnectivityInfo: t.Optional(t.Intersect([ConnectivityInfoSchema, t.Unknown()])),
    ZoneIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>Describes the setup to be used for Apache Kafka broker nodes in the cluster.</p>\n         ',
  },
)

export const ClientAuthenticationSchema = t.Object(
  {
    Sasl: t.Optional(t.Intersect([SaslSchema, t.Unknown()])),
    Tls: t.Optional(t.Intersect([TlsSchema, t.Unknown()])),
    Unauthenticated: t.Optional(t.Intersect([UnauthenticatedSchema, t.Unknown()])),
  },
  {
    description: '\n            <p>Includes all client authentication information.</p>\n         ',
  },
)

export const ConfigurationInfoSchema = t.Object(
  {
    Arn: t.Intersect([StringSchema, t.Unknown()]),
    Revision: t.Intersect([LongSchema, t.Unknown()]),
  },
  {
    description:
      '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
  },
)

export const EncryptionInfoSchema = t.Object(
  {
    EncryptionAtRest: t.Optional(t.Intersect([EncryptionAtRestSchema, t.Unknown()])),
    EncryptionInTransit: t.Optional(t.Intersect([EncryptionInTransitSchema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
  },
)

export const EnhancedMonitoringSchema = t.UnionEnum(
  ['DEFAULT', 'PER_BROKER', 'PER_TOPIC_PER_BROKER', 'PER_TOPIC_PER_PARTITION'],
  {
    description:
      '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
    default: undefined,
  },
)

export const OpenMonitoringInfoSchema = t.Object(
  { Prometheus: t.Intersect([PrometheusInfoSchema, t.Unknown()]) },
  { description: '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ' },
)

export const StringMin1Max128Schema = t.String({ minLength: 1, maxLength: 128 })

export const LoggingInfoSchema = t.Object({
  BrokerLogs: t.Intersect([BrokerLogsSchema, t.Unknown()]),
})

export const IntegerMin1Max15Schema = t.Integer({ minimum: 1, maximum: 15 })

export const StorageModeSchema = t.UnionEnum(['LOCAL', 'TIERED'], {
  description: 'Controls storage mode for various supported storage tiers.',
  default: undefined,
})

export const VpcConfigSchema = t.Object(
  {
    SubnetIds: t.Intersect([ListOfStringSchema, t.Unknown()]),
    SecurityGroupIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
  },
)

export const ListOfVpcConfigSchema = t.Array(VpcConfigSchema)

export const ServerlessSaslSchema = t.Object(
  { Iam: t.Optional(t.Intersect([IamSchema, t.Unknown()])) },
  { description: '\n            <p>Details for client authentication using SASL.</p>\n         ' },
)

export const ServerlessClientAuthenticationSchema = t.Object(
  { Sasl: t.Optional(t.Intersect([ServerlessSaslSchema, t.Unknown()])) },
  {
    description: '\n            <p>Includes all client authentication information.</p>\n         ',
  },
)

export const TimestampIso8601Schema = t.Date()

export const ConfigurationRevisionSchema = t.Object(
  {
    CreationTime: t.Intersect([TimestampIso8601Schema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Revision: t.Intersect([LongSchema, t.Unknown()]),
  },
  { description: '\n            <p>Describes a configuration revision.</p>\n         ' },
)

export const ConfigurationStateSchema = t.UnionEnum(['ACTIVE', 'DELETING', 'DELETE_FAILED'], {
  description: '\n            <p>The state of a configuration.</p>\n         ',
  default: undefined,
})

export const CreateConfigurationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  LatestRevision: t.Optional(t.Intersect([ConfigurationRevisionSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([ConfigurationStateSchema, t.Unknown()])),
})

export const VpcConnectionStateSchema = t.UnionEnum(
  [
    'CREATING',
    'AVAILABLE',
    'INACTIVE',
    'DEACTIVATING',
    'DELETING',
    'FAILED',
    'REJECTED',
    'REJECTING',
  ],
  {
    description: '\n            <p>The state of a VPC connection.</p>\n         ',
    default: undefined,
  },
)

export const MapOfStringSchema = t.Record(t.String(), StringSchema)

export const CreateVpcConnectionResponseSchema = t.Object({
  VpcConnectionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([VpcConnectionStateSchema, t.Unknown()])),
  Authentication: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClientSubnets: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  SecurityGroups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const DeleteClusterResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([ClusterStateSchema, t.Unknown()])),
})

export const DeleteClusterPolicyResponseSchema = t.Object({})

export const DeleteConfigurationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([ConfigurationStateSchema, t.Unknown()])),
})

export const DeleteVpcConnectionResponseSchema = t.Object({
  VpcConnectionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([VpcConnectionStateSchema, t.Unknown()])),
})

export const BrokerSoftwareInfoSchema = t.Object(
  {
    ConfigurationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConfigurationRevision: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    KafkaVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>Information about the current software installed on the cluster.</p>\n         ',
  },
)

export const JmxExporterSchema = t.Object(
  { EnabledInBroker: t.Intersect([BooleanSchema, t.Unknown()]) },
  {
    description:
      '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
  },
)

export const NodeExporterSchema = t.Object(
  { EnabledInBroker: t.Intersect([BooleanSchema, t.Unknown()]) },
  {
    description:
      '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
  },
)

export const PrometheusSchema = t.Object(
  {
    JmxExporter: t.Optional(t.Intersect([JmxExporterSchema, t.Unknown()])),
    NodeExporter: t.Optional(t.Intersect([NodeExporterSchema, t.Unknown()])),
  },
  { description: '\n            <p>Prometheus settings.</p>\n         ' },
)

export const OpenMonitoringSchema = t.Object(
  { Prometheus: t.Intersect([PrometheusSchema, t.Unknown()]) },
  { description: '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ' },
)

export const StateInfoSchema = t.Object({
  Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ClusterInfoSchema = t.Object(
  {
    ActiveOperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BrokerNodeGroupInfo: t.Optional(t.Intersect([BrokerNodeGroupInfoSchema, t.Unknown()])),
    ClientAuthentication: t.Optional(t.Intersect([ClientAuthenticationSchema, t.Unknown()])),
    ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    CurrentBrokerSoftwareInfo: t.Optional(t.Intersect([BrokerSoftwareInfoSchema, t.Unknown()])),
    CurrentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EncryptionInfo: t.Optional(t.Intersect([EncryptionInfoSchema, t.Unknown()])),
    EnhancedMonitoring: t.Optional(t.Intersect([EnhancedMonitoringSchema, t.Unknown()])),
    OpenMonitoring: t.Optional(t.Intersect([OpenMonitoringSchema, t.Unknown()])),
    LoggingInfo: t.Optional(t.Intersect([LoggingInfoSchema, t.Unknown()])),
    NumberOfBrokerNodes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ClusterStateSchema, t.Unknown()])),
    StateInfo: t.Optional(t.Intersect([StateInfoSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    ZookeeperConnectString: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ZookeeperConnectStringTls: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageMode: t.Optional(t.Intersect([StorageModeSchema, t.Unknown()])),
  },
  { description: '\n            <p>Returns information about a cluster.</p>\n         ' },
)

export const DescribeClusterResponseSchema = t.Object({
  ClusterInfo: t.Optional(t.Intersect([ClusterInfoSchema, t.Unknown()])),
})

export const ProvisionedSchema = t.Object(
  {
    BrokerNodeGroupInfo: t.Intersect([BrokerNodeGroupInfoSchema, t.Unknown()]),
    CurrentBrokerSoftwareInfo: t.Optional(t.Intersect([BrokerSoftwareInfoSchema, t.Unknown()])),
    ClientAuthentication: t.Optional(t.Intersect([ClientAuthenticationSchema, t.Unknown()])),
    EncryptionInfo: t.Optional(t.Intersect([EncryptionInfoSchema, t.Unknown()])),
    EnhancedMonitoring: t.Optional(t.Intersect([EnhancedMonitoringSchema, t.Unknown()])),
    OpenMonitoring: t.Optional(t.Intersect([OpenMonitoringInfoSchema, t.Unknown()])),
    LoggingInfo: t.Optional(t.Intersect([LoggingInfoSchema, t.Unknown()])),
    NumberOfBrokerNodes: t.Intersect([IntegerMin1Max15Schema, t.Unknown()]),
    ZookeeperConnectString: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ZookeeperConnectStringTls: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageMode: t.Optional(t.Intersect([StorageModeSchema, t.Unknown()])),
  },
  { description: '\n            <p>Provisioned cluster.</p>\n         ' },
)

export const ServerlessSchema = t.Object(
  {
    VpcConfigs: t.Intersect([ListOfVpcConfigSchema, t.Unknown()]),
    ClientAuthentication: t.Optional(
      t.Intersect([ServerlessClientAuthenticationSchema, t.Unknown()]),
    ),
  },
  { description: '\n            <p>Serverless cluster.</p>\n         ' },
)

export const ClusterSchema = t.Object(
  {
    ActiveOperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterType: t.Optional(t.Intersect([ClusterTypeSchema, t.Unknown()])),
    ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    CurrentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ClusterStateSchema, t.Unknown()])),
    StateInfo: t.Optional(t.Intersect([StateInfoSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    Provisioned: t.Optional(t.Intersect([ProvisionedSchema, t.Unknown()])),
    Serverless: t.Optional(t.Intersect([ServerlessSchema, t.Unknown()])),
  },
  { description: '\n            <p>Returns information about a cluster.</p>\n         ' },
)

export const DescribeClusterV2ResponseSchema = t.Object({
  ClusterInfo: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])),
})

export const ErrorInfoSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorString: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>Returns information about an error state of the cluster.</p>\n         ',
  },
)

export const ClusterOperationStepInfoSchema = t.Object(
  { StepStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: '\n            <p>State information about the operation step.</p>\n         ' },
)

export const ClusterOperationStepSchema = t.Object(
  {
    StepInfo: t.Optional(t.Intersect([ClusterOperationStepInfoSchema, t.Unknown()])),
    StepName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '\n            <p>Step taken during a cluster operation.</p>\n         ' },
)

export const ListOfClusterOperationStepSchema = t.Array(ClusterOperationStepSchema)

export const BrokerEBSVolumeInfoSchema = t.Object(
  {
    KafkaBrokerNodeId: t.Intersect([StringSchema, t.Unknown()]),
    ProvisionedThroughput: t.Optional(t.Intersect([ProvisionedThroughputSchema, t.Unknown()])),
    VolumeSizeGB: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>Specifies the EBS volume upgrade information. The broker identifier must be set to the keyword ALL. This means the changes apply to all the brokers in the cluster.</p>\n         ',
  },
)

export const ListOfBrokerEBSVolumeInfoSchema = t.Array(BrokerEBSVolumeInfoSchema)

export const MutableClusterInfoSchema = t.Object(
  {
    BrokerEBSVolumeInfo: t.Optional(t.Intersect([ListOfBrokerEBSVolumeInfoSchema, t.Unknown()])),
    ConfigurationInfo: t.Optional(t.Intersect([ConfigurationInfoSchema, t.Unknown()])),
    NumberOfBrokerNodes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EnhancedMonitoring: t.Optional(t.Intersect([EnhancedMonitoringSchema, t.Unknown()])),
    OpenMonitoring: t.Optional(t.Intersect([OpenMonitoringSchema, t.Unknown()])),
    KafkaVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LoggingInfo: t.Optional(t.Intersect([LoggingInfoSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringMin5Max32Schema, t.Unknown()])),
    ClientAuthentication: t.Optional(t.Intersect([ClientAuthenticationSchema, t.Unknown()])),
    EncryptionInfo: t.Optional(t.Intersect([EncryptionInfoSchema, t.Unknown()])),
    ConnectivityInfo: t.Optional(t.Intersect([ConnectivityInfoSchema, t.Unknown()])),
    StorageMode: t.Optional(t.Intersect([StorageModeSchema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>Information about cluster attributes that can be updated via update APIs.</p>\n         ',
  },
)

export const UserIdentityTypeSchema = t.UnionEnum(['AWSACCOUNT', 'AWSSERVICE'], {
  description:
    '\n            <p>The identity type of the requester that calls the API operation.</p>\n         ',
  default: undefined,
})

export const UserIdentitySchema = t.Object(
  {
    Type: t.Optional(t.Intersect([UserIdentityTypeSchema, t.Unknown()])),
    PrincipalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>Description of the requester that calls the API operation.</p>\n         ',
  },
)

export const VpcConnectionInfoSchema = t.Object(
  {
    VpcConnectionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserIdentity: t.Optional(t.Intersect([UserIdentitySchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  },
  { description: '\n            <p>Description of the VPC connection.</p>\n         ' },
)

export const ClusterOperationInfoSchema = t.Object(
  {
    ClientRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    ErrorInfo: t.Optional(t.Intersect([ErrorInfoSchema, t.Unknown()])),
    OperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OperationState: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OperationSteps: t.Optional(t.Intersect([ListOfClusterOperationStepSchema, t.Unknown()])),
    OperationType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceClusterInfo: t.Optional(t.Intersect([MutableClusterInfoSchema, t.Unknown()])),
    TargetClusterInfo: t.Optional(t.Intersect([MutableClusterInfoSchema, t.Unknown()])),
    VpcConnectionInfo: t.Optional(t.Intersect([VpcConnectionInfoSchema, t.Unknown()])),
  },
  { description: '\n            <p>Returns information about a cluster operation.</p>\n         ' },
)

export const DescribeClusterOperationResponseSchema = t.Object({
  ClusterOperationInfo: t.Optional(t.Intersect([ClusterOperationInfoSchema, t.Unknown()])),
})

export const ClusterOperationV2ProvisionedSchema = t.Object(
  {
    OperationSteps: t.Optional(t.Intersect([ListOfClusterOperationStepSchema, t.Unknown()])),
    SourceClusterInfo: t.Optional(t.Intersect([MutableClusterInfoSchema, t.Unknown()])),
    TargetClusterInfo: t.Optional(t.Intersect([MutableClusterInfoSchema, t.Unknown()])),
    VpcConnectionInfo: t.Optional(t.Intersect([VpcConnectionInfoSchema, t.Unknown()])),
  },
  {
    description: '\n            <p>Returns information about a provisioned cluster operation.</p>',
  },
)

export const VpcConnectionInfoServerlessSchema = t.Object(
  {
    CreationTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserIdentity: t.Optional(t.Intersect([UserIdentitySchema, t.Unknown()])),
    VpcConnectionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Description of the VPC connection.' },
)

export const ClusterOperationV2ServerlessSchema = t.Object(
  { VpcConnectionInfo: t.Optional(t.Intersect([VpcConnectionInfoServerlessSchema, t.Unknown()])) },
  { description: '\n            <p>Returns information about a serverless cluster operation.</p>' },
)

export const ClusterOperationV2Schema = t.Object(
  {
    ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterType: t.Optional(t.Intersect([ClusterTypeSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    ErrorInfo: t.Optional(t.Intersect([ErrorInfoSchema, t.Unknown()])),
    OperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OperationState: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OperationType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Provisioned: t.Optional(t.Intersect([ClusterOperationV2ProvisionedSchema, t.Unknown()])),
    Serverless: t.Optional(t.Intersect([ClusterOperationV2ServerlessSchema, t.Unknown()])),
  },
  { description: '\n            <p>Returns information about a cluster operation.</p>' },
)

export const DescribeClusterOperationV2ResponseSchema = t.Object({
  ClusterOperationInfo: t.Optional(t.Intersect([ClusterOperationV2Schema, t.Unknown()])),
})

export const DescribeConfigurationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  KafkaVersions: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  LatestRevision: t.Optional(t.Intersect([ConfigurationRevisionSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([ConfigurationStateSchema, t.Unknown()])),
})

export const BlobSchema = t.String()

export const DescribeConfigurationRevisionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Revision: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  ServerProperties: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
})

export const DescribeVpcConnectionResponseSchema = t.Object({
  VpcConnectionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  TargetClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([VpcConnectionStateSchema, t.Unknown()])),
  Authentication: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Subnets: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  SecurityGroups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const BatchDisassociateScramSecretResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  UnprocessedScramSecrets: t.Optional(
    t.Intersect([ListOfUnprocessedScramSecretSchema, t.Unknown()]),
  ),
})

export const GetBootstrapBrokersResponseSchema = t.Object({
  BootstrapBrokerString: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BootstrapBrokerStringTls: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BootstrapBrokerStringSaslScram: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BootstrapBrokerStringSaslIam: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BootstrapBrokerStringPublicTls: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BootstrapBrokerStringPublicSaslScram: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BootstrapBrokerStringPublicSaslIam: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BootstrapBrokerStringVpcConnectivityTls: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BootstrapBrokerStringVpcConnectivitySaslScram: t.Optional(
    t.Intersect([StringSchema, t.Unknown()]),
  ),
  BootstrapBrokerStringVpcConnectivitySaslIam: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CompatibleKafkaVersionSchema = t.Object(
  {
    SourceVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetVersions: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      '\n            <p>Contains source Apache Kafka versions and compatible target Apache Kafka versions.</p>\n        ',
  },
)

export const ListOfCompatibleKafkaVersionSchema = t.Array(CompatibleKafkaVersionSchema)

export const GetCompatibleKafkaVersionsResponseSchema = t.Object({
  CompatibleKafkaVersions: t.Optional(
    t.Intersect([ListOfCompatibleKafkaVersionSchema, t.Unknown()]),
  ),
})

export const GetClusterPolicyResponseSchema = t.Object({
  CurrentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfClusterOperationInfoSchema = t.Array(ClusterOperationInfoSchema)

export const ListClusterOperationsResponseSchema = t.Object({
  ClusterOperationInfoList: t.Optional(
    t.Intersect([ListOfClusterOperationInfoSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ClusterOperationV2SummarySchema = t.Object(
  {
    ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterType: t.Optional(t.Intersect([ClusterTypeSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    OperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OperationState: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OperationType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '\n            <p>Returns information about a cluster operation.</p>' },
)

export const ListOfClusterOperationV2SummarySchema = t.Array(ClusterOperationV2SummarySchema)

export const ListClusterOperationsV2ResponseSchema = t.Object({
  ClusterOperationInfoList: t.Optional(
    t.Intersect([ListOfClusterOperationV2SummarySchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfClusterInfoSchema = t.Array(ClusterInfoSchema)

export const ListClustersResponseSchema = t.Object({
  ClusterInfoList: t.Optional(t.Intersect([ListOfClusterInfoSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfClusterSchema = t.Array(ClusterSchema)

export const ListClustersV2ResponseSchema = t.Object({
  ClusterInfoList: t.Optional(t.Intersect([ListOfClusterSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfConfigurationRevisionSchema = t.Array(ConfigurationRevisionSchema)

export const ListConfigurationRevisionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Revisions: t.Optional(t.Intersect([ListOfConfigurationRevisionSchema, t.Unknown()])),
})

export const ConfigurationSchema = t.Object(
  {
    Arn: t.Intersect([StringSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampIso8601Schema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    KafkaVersions: t.Intersect([ListOfStringSchema, t.Unknown()]),
    LatestRevision: t.Intersect([ConfigurationRevisionSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    State: t.Intersect([ConfigurationStateSchema, t.Unknown()]),
  },
  { description: '\n            <p>Represents an MSK Configuration.</p>\n         ' },
)

export const ListOfConfigurationSchema = t.Array(ConfigurationSchema)

export const ListConfigurationsResponseSchema = t.Object({
  Configurations: t.Optional(t.Intersect([ListOfConfigurationSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const KafkaVersionStatusSchema = t.UnionEnum(['ACTIVE', 'DEPRECATED'], {
  default: undefined,
})

export const KafkaVersionSchema = t.Object({
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([KafkaVersionStatusSchema, t.Unknown()])),
})

export const ListOfKafkaVersionSchema = t.Array(KafkaVersionSchema)

export const ListKafkaVersionsResponseSchema = t.Object({
  KafkaVersions: t.Optional(t.Intersect([ListOfKafkaVersionSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DoubleSchema = t.Number({ format: 'double' })

export const BrokerNodeInfoSchema = t.Object(
  {
    AttachedENIId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BrokerId: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    ClientSubnet: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientVpcIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CurrentBrokerSoftwareInfo: t.Optional(t.Intersect([BrokerSoftwareInfoSchema, t.Unknown()])),
    Endpoints: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  { description: '\n            <p>BrokerNodeInfo</p>\n         ' },
)

export const NodeTypeSchema = t.Literal('BROKER', {
  description: '\n            <p>The broker or Zookeeper node.</p>\n         ',
})

export const ZookeeperNodeInfoSchema = t.Object(
  {
    AttachedENIId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientVpcIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Endpoints: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    ZookeeperId: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    ZookeeperVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '\n            <p>Zookeeper node information.</p>\n         ' },
)

export const NodeInfoSchema = t.Object(
  {
    AddedToClusterTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BrokerNodeInfo: t.Optional(t.Intersect([BrokerNodeInfoSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([NodeTypeSchema, t.Unknown()])),
    ZookeeperNodeInfo: t.Optional(t.Intersect([ZookeeperNodeInfoSchema, t.Unknown()])),
  },
  { description: '\n            <p>The node information object.</p>\n         ' },
)

export const ListOfNodeInfoSchema = t.Array(NodeInfoSchema)

export const ListNodesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  NodeInfoList: t.Optional(t.Intersect([ListOfNodeInfoSchema, t.Unknown()])),
})

export const ListScramSecretsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SecretArnList: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const ClientVpcConnectionSchema = t.Object(
  {
    Authentication: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    State: t.Optional(t.Intersect([VpcConnectionStateSchema, t.Unknown()])),
    VpcConnectionArn: t.Intersect([StringSchema, t.Unknown()]),
    Owner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '\n            <p>The client VPC connection object.</p>\n         ' },
)

export const ListOfClientVpcConnectionSchema = t.Array(ClientVpcConnectionSchema)

export const ListClientVpcConnectionsResponseSchema = t.Object({
  ClientVpcConnections: t.Optional(t.Intersect([ListOfClientVpcConnectionSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const VpcConnectionSchema = t.Object(
  {
    VpcConnectionArn: t.Intersect([StringSchema, t.Unknown()]),
    TargetClusterArn: t.Intersect([StringSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    Authentication: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([VpcConnectionStateSchema, t.Unknown()])),
  },
  { description: '\n            <p>The VPC connection object.</p>\n         ' },
)

export const ListOfVpcConnectionSchema = t.Array(VpcConnectionSchema)

export const ListVpcConnectionsResponseSchema = t.Object({
  VpcConnections: t.Optional(t.Intersect([ListOfVpcConnectionSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RejectClientVpcConnectionResponseSchema = t.Object({})

export const PutClusterPolicyResponseSchema = t.Object({
  CurrentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RebootBrokerResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClusterOperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateBrokerCountResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClusterOperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateBrokerTypeResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClusterOperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateBrokerStorageResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClusterOperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateConfigurationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestRevision: t.Optional(t.Intersect([ConfigurationRevisionSchema, t.Unknown()])),
})

export const UpdateConnectivityResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClusterOperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateClusterConfigurationResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClusterOperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateClusterKafkaVersionResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClusterOperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateMonitoringResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClusterOperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateSecurityResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClusterOperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateStorageResponseSchema = t.Object({
  ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClusterOperationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BatchAssociateScramSecretRequestSchema = t.Object(
  { SecretArnList: t.Intersect([ListOfStringSchema, t.Unknown()]) },
  {
    title: 'BatchAssociateScramSecretRequest',
    description: '\n            <p>Associates sasl scram secrets to cluster.</p>\n         ',
  },
)

export const ProvisionedRequestSchema = t.Object(
  {
    BrokerNodeGroupInfo: t.Intersect([BrokerNodeGroupInfoSchema, t.Unknown()]),
    ClientAuthentication: t.Optional(t.Intersect([ClientAuthenticationSchema, t.Unknown()])),
    ConfigurationInfo: t.Optional(t.Intersect([ConfigurationInfoSchema, t.Unknown()])),
    EncryptionInfo: t.Optional(t.Intersect([EncryptionInfoSchema, t.Unknown()])),
    EnhancedMonitoring: t.Optional(t.Intersect([EnhancedMonitoringSchema, t.Unknown()])),
    OpenMonitoring: t.Optional(t.Intersect([OpenMonitoringInfoSchema, t.Unknown()])),
    KafkaVersion: t.Intersect([StringMin1Max128Schema, t.Unknown()]),
    LoggingInfo: t.Optional(t.Intersect([LoggingInfoSchema, t.Unknown()])),
    NumberOfBrokerNodes: t.Intersect([IntegerMin1Max15Schema, t.Unknown()]),
    StorageMode: t.Optional(t.Intersect([StorageModeSchema, t.Unknown()])),
  },
  { description: '\n            <p>Provisioned cluster request.</p>\n         ' },
)

export const ServerlessRequestSchema = t.Object(
  {
    VpcConfigs: t.Intersect([ListOfVpcConfigSchema, t.Unknown()]),
    ClientAuthentication: t.Optional(
      t.Intersect([ServerlessClientAuthenticationSchema, t.Unknown()]),
    ),
  },
  { description: '\n            <p>Serverless cluster request.</p>\n         ' },
)

export const StringMin1Max64Schema = t.String({ minLength: 1, maxLength: 64 })

export const CreateClusterV2RequestSchema = t.Object(
  {
    ClusterName: t.Intersect([StringMin1Max64Schema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    Provisioned: t.Optional(t.Intersect([ProvisionedRequestSchema, t.Unknown()])),
    Serverless: t.Optional(t.Intersect([ServerlessRequestSchema, t.Unknown()])),
  },
  { title: 'CreateClusterV2Request' },
)

export const CreateClusterRequestSchema = t.Object(
  {
    BrokerNodeGroupInfo: t.Intersect([BrokerNodeGroupInfoSchema, t.Unknown()]),
    ClientAuthentication: t.Optional(t.Intersect([ClientAuthenticationSchema, t.Unknown()])),
    ClusterName: t.Intersect([StringMin1Max64Schema, t.Unknown()]),
    ConfigurationInfo: t.Optional(t.Intersect([ConfigurationInfoSchema, t.Unknown()])),
    EncryptionInfo: t.Optional(t.Intersect([EncryptionInfoSchema, t.Unknown()])),
    EnhancedMonitoring: t.Optional(t.Intersect([EnhancedMonitoringSchema, t.Unknown()])),
    OpenMonitoring: t.Optional(t.Intersect([OpenMonitoringInfoSchema, t.Unknown()])),
    KafkaVersion: t.Intersect([StringMin1Max128Schema, t.Unknown()]),
    LoggingInfo: t.Optional(t.Intersect([LoggingInfoSchema, t.Unknown()])),
    NumberOfBrokerNodes: t.Intersect([IntegerMin1Max15Schema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    StorageMode: t.Optional(t.Intersect([StorageModeSchema, t.Unknown()])),
  },
  { title: 'CreateClusterRequest' },
)

export const CreateConfigurationRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KafkaVersions: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    ServerProperties: t.Intersect([BlobSchema, t.Unknown()]),
  },
  { title: 'CreateConfigurationRequest' },
)

export const CreateVpcConnectionRequestSchema = t.Object(
  {
    TargetClusterArn: t.Intersect([StringSchema, t.Unknown()]),
    Authentication: t.Intersect([StringSchema, t.Unknown()]),
    VpcId: t.Intersect([StringSchema, t.Unknown()]),
    ClientSubnets: t.Intersect([ListOfStringSchema, t.Unknown()]),
    SecurityGroups: t.Intersect([ListOfStringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  { title: 'CreateVpcConnectionRequest' },
)

export const DeleteClusterRequestSchema = t.Object({}, { title: 'DeleteClusterRequest' })

export const DeleteClusterPolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteClusterPolicyRequest' },
)

export const DeleteConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteConfigurationRequest' },
)

export const DeleteVpcConnectionRequestSchema = t.Object(
  {},
  { title: 'DeleteVpcConnectionRequest' },
)

export const DescribeClusterOperationRequestSchema = t.Object(
  {},
  { title: 'DescribeClusterOperationRequest' },
)

export const DescribeClusterOperationV2RequestSchema = t.Object(
  {},
  { title: 'DescribeClusterOperationV2Request' },
)

export const DescribeClusterRequestSchema = t.Object({}, { title: 'DescribeClusterRequest' })

export const DescribeClusterV2RequestSchema = t.Object({}, { title: 'DescribeClusterV2Request' })

export const DescribeConfigurationRequestSchema = t.Object(
  {},
  { title: 'DescribeConfigurationRequest' },
)

export const DescribeConfigurationRevisionRequestSchema = t.Object(
  {},
  { title: 'DescribeConfigurationRevisionRequest' },
)

export const DescribeVpcConnectionRequestSchema = t.Object(
  {},
  { title: 'DescribeVpcConnectionRequest' },
)

export const BatchDisassociateScramSecretRequestSchema = t.Object(
  { SecretArnList: t.Intersect([ListOfStringSchema, t.Unknown()]) },
  {
    title: 'BatchDisassociateScramSecretRequest',
    description: '\n            <p>Disassociates sasl scram secrets to cluster.</p>\n         ',
  },
)

export const GetBootstrapBrokersRequestSchema = t.Object(
  {},
  { title: 'GetBootstrapBrokersRequest' },
)

export const GetCompatibleKafkaVersionsRequestSchema = t.Object(
  {},
  { title: 'GetCompatibleKafkaVersionsRequest' },
)

export const GetClusterPolicyRequestSchema = t.Object({}, { title: 'GetClusterPolicyRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListClusterOperationsRequestSchema = t.Object(
  {},
  { title: 'ListClusterOperationsRequest' },
)

export const ListClusterOperationsV2RequestSchema = t.Object(
  {},
  { title: 'ListClusterOperationsV2Request' },
)

export const ListClustersRequestSchema = t.Object({}, { title: 'ListClustersRequest' })

export const ListClustersV2RequestSchema = t.Object({}, { title: 'ListClustersV2Request' })

export const ListConfigurationRevisionsRequestSchema = t.Object(
  {},
  { title: 'ListConfigurationRevisionsRequest' },
)

export const ListConfigurationsRequestSchema = t.Object({}, { title: 'ListConfigurationsRequest' })

export const ListKafkaVersionsRequestSchema = t.Object({}, { title: 'ListKafkaVersionsRequest' })

export const ListNodesRequestSchema = t.Object({}, { title: 'ListNodesRequest' })

export const ListScramSecretsRequestSchema = t.Object({}, { title: 'ListScramSecretsRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListClientVpcConnectionsRequestSchema = t.Object(
  {},
  { title: 'ListClientVpcConnectionsRequest' },
)

export const ListVpcConnectionsRequestSchema = t.Object({}, { title: 'ListVpcConnectionsRequest' })

export const RejectClientVpcConnectionRequestSchema = t.Object(
  { VpcConnectionArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'RejectClientVpcConnectionRequest' },
)

export const PutClusterPolicyRequestSchema = t.Object(
  {
    CurrentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Policy: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'PutClusterPolicyRequest' },
)

export const RebootBrokerRequestSchema = t.Object(
  { BrokerIds: t.Intersect([ListOfStringSchema, t.Unknown()]) },
  { title: 'RebootBrokerRequest', description: 'Reboots a node.' },
)

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([MapOfStringSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateBrokerCountRequestSchema = t.Object(
  {
    CurrentVersion: t.Intersect([StringSchema, t.Unknown()]),
    TargetNumberOfBrokerNodes: t.Intersect([IntegerMin1Max15Schema, t.Unknown()]),
  },
  { title: 'UpdateBrokerCountRequest' },
)

export const UpdateBrokerTypeRequestSchema = t.Object(
  {
    CurrentVersion: t.Intersect([StringSchema, t.Unknown()]),
    TargetInstanceType: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'UpdateBrokerTypeRequest' },
)

export const UpdateBrokerStorageRequestSchema = t.Object(
  {
    CurrentVersion: t.Intersect([StringSchema, t.Unknown()]),
    TargetBrokerEBSVolumeInfo: t.Intersect([ListOfBrokerEBSVolumeInfoSchema, t.Unknown()]),
  },
  { title: 'UpdateBrokerStorageRequest' },
)

export const UpdateClusterConfigurationRequestSchema = t.Object(
  {
    ConfigurationInfo: t.Intersect([ConfigurationInfoSchema, t.Unknown()]),
    CurrentVersion: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'UpdateClusterConfigurationRequest' },
)

export const UpdateClusterKafkaVersionRequestSchema = t.Object(
  {
    ConfigurationInfo: t.Optional(t.Intersect([ConfigurationInfoSchema, t.Unknown()])),
    CurrentVersion: t.Intersect([StringSchema, t.Unknown()]),
    TargetKafkaVersion: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'UpdateClusterKafkaVersionRequest' },
)

export const UpdateMonitoringRequestSchema = t.Object(
  {
    CurrentVersion: t.Intersect([StringSchema, t.Unknown()]),
    EnhancedMonitoring: t.Optional(t.Intersect([EnhancedMonitoringSchema, t.Unknown()])),
    OpenMonitoring: t.Optional(t.Intersect([OpenMonitoringInfoSchema, t.Unknown()])),
    LoggingInfo: t.Optional(t.Intersect([LoggingInfoSchema, t.Unknown()])),
  },
  { title: 'UpdateMonitoringRequest', description: 'Request body for UpdateMonitoring.' },
)

export const UpdateSecurityRequestSchema = t.Object(
  {
    ClientAuthentication: t.Optional(t.Intersect([ClientAuthenticationSchema, t.Unknown()])),
    CurrentVersion: t.Intersect([StringSchema, t.Unknown()]),
    EncryptionInfo: t.Optional(t.Intersect([EncryptionInfoSchema, t.Unknown()])),
  },
  { title: 'UpdateSecurityRequest' },
)

export const UpdateStorageRequestSchema = t.Object(
  {
    CurrentVersion: t.Intersect([StringSchema, t.Unknown()]),
    ProvisionedThroughput: t.Optional(t.Intersect([ProvisionedThroughputSchema, t.Unknown()])),
    StorageMode: t.Optional(t.Intersect([StorageModeSchema, t.Unknown()])),
    VolumeSizeGB: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    title: 'UpdateStorageRequest',
    description:
      '\n            <p>Request object for UpdateStorage api. Its used to update the storage attributes for the cluster.</p>\n         ',
  },
)

export const UpdateConfigurationRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServerProperties: t.Intersect([BlobSchema, t.Unknown()]),
  },
  { title: 'UpdateConfigurationRequest' },
)

export const UpdateConnectivityRequestSchema = t.Object(
  {
    ConnectivityInfo: t.Intersect([ConnectivityInfoSchema, t.Unknown()]),
    CurrentVersion: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'UpdateConnectivityRequest', description: 'Request body for UpdateConnectivity.' },
)
