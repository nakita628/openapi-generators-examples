import { type } from 'arktype'

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const UnprocessedScramSecretSchema = type({
  'ErrorCode?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>Error code for associate/disassociate failure.</p>\n         ',
    ),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>Error message for associate/disassociate failure.</p>\n         ',
    ),
  ),
  'SecretArn?': type(StringSchema).and(
    type('unknown').describe('\n            <p>AWS Secrets Manager secret ARN.</p>\n         '),
  ),
}).describe(
  '\n            <p>Error info for scram secret associate/disassociate failure.</p>\n         ',
)

export type UnprocessedScramSecretSchema = typeof UnprocessedScramSecretSchema.infer

export const ListOfUnprocessedScramSecretSchema = type(UnprocessedScramSecretSchema).array()

export type ListOfUnprocessedScramSecretSchema = typeof ListOfUnprocessedScramSecretSchema.infer

export const BatchAssociateScramSecretResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
    ),
  ),
  'UnprocessedScramSecrets?': type(ListOfUnprocessedScramSecretSchema).and(
    type('unknown').describe(
      '\n            <p>List of errors when associating secrets to cluster.</p>\n         ',
    ),
  ),
})

export type BatchAssociateScramSecretResponseSchema =
  typeof BatchAssociateScramSecretResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestExceptionSchema = typeof BadRequestExceptionSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedExceptionSchema = typeof UnauthorizedExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorExceptionSchema = typeof InternalServerErrorExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenExceptionSchema = typeof ForbiddenExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundExceptionSchema = typeof NotFoundExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableExceptionSchema = typeof ServiceUnavailableExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsExceptionSchema = typeof TooManyRequestsExceptionSchema.infer

export const ClusterStateSchema = type(
  "'ACTIVE' | 'CREATING' | 'DELETING' | 'FAILED' | 'HEALING' | 'MAINTENANCE' | 'REBOOTING_BROKER' | 'UPDATING'",
).describe('\n            <p>The state of the Apache Kafka cluster.</p>\n         ')

export type ClusterStateSchema = typeof ClusterStateSchema.infer

export const CreateClusterResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
    ),
  ),
  'ClusterName?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The name of the MSK cluster.</p>\n         '),
  ),
  'State?': type(ClusterStateSchema).and(
    type('unknown').describe(
      '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
    ),
  ),
})

export type CreateClusterResponseSchema = typeof CreateClusterResponseSchema.infer

export const BrokerAZDistributionSchema = type("'DEFAULT'").describe(
  "\n            <p>The distribution of broker nodes across Availability Zones. This is an optional parameter. If you don't specify it, Amazon MSK gives it the value DEFAULT. You can also explicitly set this parameter to the value DEFAULT. No other values are currently allowed.</p>\n         <p>Amazon MSK distributes the broker nodes evenly across the Availability Zones that correspond to the subnets you provide when you create the cluster.</p>\n         ",
)

export type BrokerAZDistributionSchema = typeof BrokerAZDistributionSchema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfStringSchema = typeof ListOfStringSchema.infer

export const StringMin5Max32Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type StringMin5Max32Schema = typeof StringMin5Max32Schema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const IntegerSchema = type('number.integer')

export type IntegerSchema = typeof IntegerSchema.infer

export const ProvisionedThroughputSchema = type({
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
)

export type ProvisionedThroughputSchema = typeof ProvisionedThroughputSchema.infer

export const IntegerMin1Max16384Schema = type('number.integer >= 1 & number.integer <= 16384')

export type IntegerMin1Max16384Schema = typeof IntegerMin1Max16384Schema.infer

export const EBSStorageInfoSchema = type({
  'ProvisionedThroughput?': type(ProvisionedThroughputSchema).and(
    type('unknown').describe(
      '\n            <p>EBS volume provisioned throughput information.</p>\n         ',
    ),
  ),
  'VolumeSize?': type(IntegerMin1Max16384Schema).and(
    type('unknown').describe(
      '\n            <p>The size in GiB of the EBS volume for the data drive on each broker node.</p>\n         ',
    ),
  ),
}).describe(
  '\n            <p>Contains information about the EBS storage volumes attached to Apache Kafka broker nodes.</p>\n         ',
)

export type EBSStorageInfoSchema = typeof EBSStorageInfoSchema.infer

export const StorageInfoSchema = type({
  'EbsStorageInfo?': type(EBSStorageInfoSchema).and(
    type('unknown').describe('\n            <p>EBS volume information.</p>\n         '),
  ),
}).describe(
  '\n            <p>Contains information about storage volumes attached to MSK broker nodes.</p>\n         ',
)

export type StorageInfoSchema = typeof StorageInfoSchema.infer

export const PublicAccessSchema = type({
  'Type?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The value DISABLED indicates that public access is turned off. SERVICE_PROVIDED_EIPS indicates that public access is turned on.</p>\n         ',
    ),
  ),
}).describe('Public access control for brokers.')

export type PublicAccessSchema = typeof PublicAccessSchema.infer

export const VpcConnectivityScramSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '\n            <p>SASL/SCRAM authentication is on or off for VPC connectivity.</p>\n         ',
    ),
  ),
}).describe(
  '\n            <p>Details for SASL/SCRAM client authentication for VPC connectivity.</p>\n         ',
)

export type VpcConnectivityScramSchema = typeof VpcConnectivityScramSchema.infer

export const VpcConnectivityIamSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '\n            <p>SASL/IAM authentication is on or off for VPC connectivity.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Details for IAM access control for VPC connectivity.</p>\n         ')

export type VpcConnectivityIamSchema = typeof VpcConnectivityIamSchema.infer

export const VpcConnectivitySaslSchema = type({
  'Scram?': type(VpcConnectivityScramSchema).and(
    type('unknown').describe(
      '\n            <p>Details for SASL/SCRAM client authentication for VPC connectivity.</p>\n         ',
    ),
  ),
  'Iam?': type(VpcConnectivityIamSchema).and(
    type('unknown').describe(
      '\n            <p>Details for SASL/IAM client authentication for VPC connectivity.</p>\n         ',
    ),
  ),
}).describe(
  '\n            <p>Details for SASL client authentication for VPC connectivity.</p>\n         ',
)

export type VpcConnectivitySaslSchema = typeof VpcConnectivitySaslSchema.infer

export const VpcConnectivityTlsSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '\n            <p>TLS authentication is on or off for VPC connectivity.</p>\n         ',
    ),
  ),
}).describe(
  '\n            <p>Details for TLS client authentication for VPC connectivity.</p>\n         ',
)

export type VpcConnectivityTlsSchema = typeof VpcConnectivityTlsSchema.infer

export const VpcConnectivityClientAuthenticationSchema = type({
  'Sasl?': type(VpcConnectivitySaslSchema).and(
    type('unknown').describe(
      '\n            <p>SASL authentication type details for VPC connectivity.</p>\n         ',
    ),
  ),
  'Tls?': type(VpcConnectivityTlsSchema).and(
    type('unknown').describe(
      '\n            <p>TLS authentication type details for VPC connectivity.</p>\n         ',
    ),
  ),
}).describe(
  '\n            <p>Includes all client authentication information for VPC connectivity.</p>\n         ',
)

export type VpcConnectivityClientAuthenticationSchema =
  typeof VpcConnectivityClientAuthenticationSchema.infer

export const VpcConnectivitySchema = type({
  'ClientAuthentication?': type(VpcConnectivityClientAuthenticationSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all client authentication information for VPC connectivity.</p>\n         ',
    ),
  ),
}).describe('VPC connectivity access control for brokers.')

export type VpcConnectivitySchema = typeof VpcConnectivitySchema.infer

export const ConnectivityInfoSchema = type({
  'PublicAccess?': type(PublicAccessSchema).and(
    type('unknown').describe('\n            <p>Public access control for brokers.</p>\n         '),
  ),
  'VpcConnectivity?': type(VpcConnectivitySchema).and(
    type('unknown').describe(
      '\n            <p>VPC connectivity access control for brokers.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Information about the broker access configuration.</p>\n         ')

export type ConnectivityInfoSchema = typeof ConnectivityInfoSchema.infer

export const ScramSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '\n            <p>SASL/SCRAM authentication is enabled or not.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Details for SASL/SCRAM client authentication.</p>\n         ')

export type ScramSchema = typeof ScramSchema.infer

export const IamSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '\n            <p>Indicates whether IAM access control is enabled.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Details for IAM access control.</p>\n         ')

export type IamSchema = typeof IamSchema.infer

export const SaslSchema = type({
  'Scram?': type(ScramSchema).and(
    type('unknown').describe(
      '\n            <p>Details for SASL/SCRAM client authentication.</p>\n         ',
    ),
  ),
  'Iam?': type(IamSchema).and(
    type('unknown').describe(
      '\n            <p>Indicates whether IAM access control is enabled.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Details for client authentication using SASL.</p>\n         ')

export type SaslSchema = typeof SaslSchema.infer

export const TlsSchema = type({
  'CertificateAuthorityArnList?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>List of ACM Certificate Authority ARNs.</p>\n         ',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '\n            <p>Specifies whether you want to turn on or turn off TLS authentication.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Details for client authentication using TLS.</p>\n         ')

export type TlsSchema = typeof TlsSchema.infer

export const UnauthenticatedSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '\n            <p>Specifies whether you want to turn on or turn off unauthenticated traffic to your cluster.</p>\n         ',
    ),
  ),
})

export type UnauthenticatedSchema = typeof UnauthenticatedSchema.infer

export const LongSchema = type('number.integer')

export type LongSchema = typeof LongSchema.infer

export const EncryptionAtRestSchema = type({
  DataVolumeKMSKeyId: type(StringSchema).and(
    type('unknown').describe(
      "\n            <p>The ARN of the AWS KMS key for encrypting data at rest. If you don't specify a KMS key, MSK creates one for you and uses it.</p>\n         ",
    ),
  ),
}).describe('\n            <p>The data-volume encryption details.</p>\n         ')

export type EncryptionAtRestSchema = typeof EncryptionAtRestSchema.infer

export const ClientBrokerSchema = type("'TLS' | 'TLS_PLAINTEXT' | 'PLAINTEXT'").describe(
  '\n            <p>Client-broker encryption in transit setting.</p>\n         ',
)

export type ClientBrokerSchema = typeof ClientBrokerSchema.infer

export const EncryptionInTransitSchema = type({
  'ClientBroker?': type(ClientBrokerSchema).and(
    type('unknown').describe(
      '\n            <p>Indicates the encryption setting for data in transit between clients and brokers. The following are the possible values.</p>\n            <p>\n               TLS means that client-broker communication is enabled with TLS only.</p>\n            <p>\n               TLS_PLAINTEXT means that client-broker communication is enabled for both TLS-encrypted, as well as plaintext data.</p>\n            <p>\n               PLAINTEXT means that client-broker communication is enabled in plaintext only.</p>\n            <p>The default value is TLS_PLAINTEXT.</p>\n         ',
    ),
  ),
  'InCluster?': type(BooleanSchema).and(
    type('unknown').describe(
      '\n            <p>When set to true, it indicates that data communication among the broker nodes of the cluster is encrypted. When set to false, the communication happens in plaintext.</p>\n            <p>The default value is true.</p>\n         ',
    ),
  ),
}).describe('\n            <p>The settings for encrypting data in transit.</p>\n         ')

export type EncryptionInTransitSchema = typeof EncryptionInTransitSchema.infer

export const JmxExporterInfoSchema = type({
  EnabledInBroker: type(BooleanSchema).and(
    type('unknown').describe(
      '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
    ),
  ),
}).describe(
  '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
)

export type JmxExporterInfoSchema = typeof JmxExporterInfoSchema.infer

export const NodeExporterInfoSchema = type({
  EnabledInBroker: type(BooleanSchema).and(
    type('unknown').describe(
      '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
    ),
  ),
}).describe(
  '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
)

export type NodeExporterInfoSchema = typeof NodeExporterInfoSchema.infer

export const PrometheusInfoSchema = type({
  'JmxExporter?': type(JmxExporterInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
    ),
  ),
  'NodeExporter?': type(NodeExporterInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Prometheus settings.</p>\n         ')

export type PrometheusInfoSchema = typeof PrometheusInfoSchema.infer

export const CloudWatchLogsSchema = type({
  Enabled: type(BooleanSchema).and('unknown'),
  'LogGroup?': type(StringSchema).and('unknown'),
})

export type CloudWatchLogsSchema = typeof CloudWatchLogsSchema.infer

export const FirehoseSchema = type({
  'DeliveryStream?': type(StringSchema).and('unknown'),
  Enabled: type(BooleanSchema).and('unknown'),
})

export type FirehoseSchema = typeof FirehoseSchema.infer

export const S3Schema = type({
  'Bucket?': type(StringSchema).and('unknown'),
  Enabled: type(BooleanSchema).and('unknown'),
  'Prefix?': type(StringSchema).and('unknown'),
})

export type S3Schema = typeof S3Schema.infer

export const BrokerLogsSchema = type({
  'CloudWatchLogs?': type(CloudWatchLogsSchema).and('unknown'),
  'Firehose?': type(FirehoseSchema).and('unknown'),
  'S3?': type(S3Schema).and('unknown'),
})

export type BrokerLogsSchema = typeof BrokerLogsSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictExceptionSchema = typeof ConflictExceptionSchema.infer

export const ClusterTypeSchema = type("'PROVISIONED' | 'SERVERLESS'").describe(
  '\n            <p>The type of cluster.</p>\n         ',
)

export type ClusterTypeSchema = typeof ClusterTypeSchema.infer

export const CreateClusterV2ResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
    ),
  ),
  'ClusterName?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The name of the MSK cluster.</p>\n         '),
  ),
  'State?': type(ClusterStateSchema).and(
    type('unknown').describe(
      '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
    ),
  ),
  'ClusterType?': type(ClusterTypeSchema).and(
    type('unknown').describe(
      '\n            <p>The type of the cluster. The possible states are PROVISIONED or SERVERLESS.</p>\n         ',
    ),
  ),
})

export type CreateClusterV2ResponseSchema = typeof CreateClusterV2ResponseSchema.infer

export const BrokerNodeGroupInfoSchema = type({
  'BrokerAZDistribution?': type(BrokerAZDistributionSchema).and(
    type('unknown').describe(
      "\n            <p>The distribution of broker nodes across Availability Zones. This is an optional parameter. If you don't specify it, Amazon MSK gives it the value DEFAULT. You can also explicitly set this parameter to the value DEFAULT. No other values are currently allowed.</p>\n         <p>Amazon MSK distributes the broker nodes evenly across the Availability Zones that correspond to the subnets you provide when you create the cluster.</p>\n         ",
    ),
  ),
  ClientSubnets: type(ListOfStringSchema).and(
    type('unknown').describe(
      "\n            <p>The list of subnets to connect to in the client virtual private cloud (VPC). AWS creates elastic network interfaces inside these subnets. Client applications use elastic network interfaces to produce and consume data. Client subnets can't occupy the Availability Zone with ID use use1-az3.</p>\n         ",
    ),
  ),
  InstanceType: type(StringMin5Max32Schema).and(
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
)

export type BrokerNodeGroupInfoSchema = typeof BrokerNodeGroupInfoSchema.infer

export const ClientAuthenticationSchema = type({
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
}).describe('\n            <p>Includes all client authentication information.</p>\n         ')

export type ClientAuthenticationSchema = typeof ClientAuthenticationSchema.infer

export const ConfigurationInfoSchema = type({
  Arn: type(StringSchema).and(
    type('unknown').describe('\n            <p>ARN of the configuration to use.</p>\n         '),
  ),
  Revision: type(LongSchema).and(
    type('unknown').describe(
      '\n            <p>The revision of the configuration to use.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Specifies the configuration to use for the brokers.</p>\n         ')

export type ConfigurationInfoSchema = typeof ConfigurationInfoSchema.infer

export const EncryptionInfoSchema = type({
  'EncryptionAtRest?': type(EncryptionAtRestSchema).and(
    type('unknown').describe('\n            <p>The data-volume encryption details.</p>\n         '),
  ),
  'EncryptionInTransit?': type(EncryptionInTransitSchema).and(
    type('unknown').describe(
      '\n            <p>The details for encryption in transit.</p>\n         ',
    ),
  ),
}).describe(
  '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
)

export type EncryptionInfoSchema = typeof EncryptionInfoSchema.infer

export const EnhancedMonitoringSchema = type(
  "'DEFAULT' | 'PER_BROKER' | 'PER_TOPIC_PER_BROKER' | 'PER_TOPIC_PER_PARTITION'",
).describe(
  '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
)

export type EnhancedMonitoringSchema = typeof EnhancedMonitoringSchema.infer

export const OpenMonitoringInfoSchema = type({
  Prometheus: type(PrometheusInfoSchema).and(
    type('unknown').describe('\n            <p>Prometheus settings.</p>\n         '),
  ),
}).describe('\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ')

export type OpenMonitoringInfoSchema = typeof OpenMonitoringInfoSchema.infer

export const StringMin1Max128Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type StringMin1Max128Schema = typeof StringMin1Max128Schema.infer

export const LoggingInfoSchema = type({ BrokerLogs: type(BrokerLogsSchema).and('unknown') })

export type LoggingInfoSchema = typeof LoggingInfoSchema.infer

export const IntegerMin1Max15Schema = type('number.integer >= 1 & number.integer <= 15')

export type IntegerMin1Max15Schema = typeof IntegerMin1Max15Schema.infer

export const StorageModeSchema = type("'LOCAL' | 'TIERED'").describe(
  'Controls storage mode for various supported storage tiers.',
)

export type StorageModeSchema = typeof StorageModeSchema.infer

export const VpcConfigSchema = type({
  SubnetIds: type(ListOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>The IDs of the subnets associated with the cluster.</p>\n         ',
    ),
  ),
  'SecurityGroupIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>The IDs of the security groups associated with the cluster.</p>\n         ',
    ),
  ),
}).describe('\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ')

export type VpcConfigSchema = typeof VpcConfigSchema.infer

export const ListOfVpcConfigSchema = type(VpcConfigSchema).array()

export type ListOfVpcConfigSchema = typeof ListOfVpcConfigSchema.infer

export const ServerlessSaslSchema = type({
  'Iam?': type(IamSchema).and(
    type('unknown').describe(
      '\n            <p>Indicates whether IAM access control is enabled.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Details for client authentication using SASL.</p>\n         ')

export type ServerlessSaslSchema = typeof ServerlessSaslSchema.infer

export const ServerlessClientAuthenticationSchema = type({
  'Sasl?': type(ServerlessSaslSchema).and(
    type('unknown').describe(
      '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Includes all client authentication information.</p>\n         ')

export type ServerlessClientAuthenticationSchema = typeof ServerlessClientAuthenticationSchema.infer

export const TimestampIso8601Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampIso8601Schema = typeof TimestampIso8601Schema.infer

export const ConfigurationRevisionSchema = type({
  CreationTime: type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '\n            <p>The time when the configuration revision was created.</p>\n         ',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The description of the configuration revision.</p>\n         ',
    ),
  ),
  Revision: type(LongSchema).and(
    type('unknown').describe('\n            <p>The revision number.</p>\n         '),
  ),
}).describe('\n            <p>Describes a configuration revision.</p>\n         ')

export type ConfigurationRevisionSchema = typeof ConfigurationRevisionSchema.infer

export const ConfigurationStateSchema = type("'ACTIVE' | 'DELETING' | 'DELETE_FAILED'").describe(
  '\n            <p>The state of a configuration.</p>\n         ',
)

export type ConfigurationStateSchema = typeof ConfigurationStateSchema.infer

export const CreateConfigurationResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
    ),
  ),
  'CreationTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '\n            <p>The time when the configuration was created.</p>\n         ',
    ),
  ),
  'LatestRevision?': type(ConfigurationRevisionSchema).and(
    type('unknown').describe(
      '\n            <p>Latest revision of the configuration.</p>\n         ',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The name of the configuration.</p>\n         '),
  ),
  'State?': type(ConfigurationStateSchema).and(
    type('unknown').describe(
      '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
    ),
  ),
})

export type CreateConfigurationResponseSchema = typeof CreateConfigurationResponseSchema.infer

export const VpcConnectionStateSchema = type(
  "'CREATING' | 'AVAILABLE' | 'INACTIVE' | 'DEACTIVATING' | 'DELETING' | 'FAILED' | 'REJECTED' | 'REJECTING'",
).describe('\n            <p>The state of a VPC connection.</p>\n         ')

export type VpcConnectionStateSchema = typeof VpcConnectionStateSchema.infer

export const MapOfStringSchema = type({ '[string]': StringSchema })

export type MapOfStringSchema = typeof MapOfStringSchema.infer

export const CreateVpcConnectionResponseSchema = type({
  'VpcConnectionArn?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The VPC connection ARN.</p>\n         '),
  ),
  'State?': type(VpcConnectionStateSchema).and(
    type('unknown').describe('\n            <p>The State of Vpc Connection.</p>\n         '),
  ),
  'Authentication?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The authentication type of VPC connection.</p>\n         ',
    ),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The VPC ID of the VPC connection.</p>\n         '),
  ),
  'ClientSubnets?': type(ListOfStringSchema).and(
    type('unknown').describe('\n            <p>The list of client subnets.</p>\n         '),
  ),
  'SecurityGroups?': type(ListOfStringSchema).and(
    type('unknown').describe('\n            <p>The list of security groups.</p>\n         '),
  ),
  'CreationTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '\n            <p>The creation time of VPC connection.</p>\n         ',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>A map of tags for the VPC connection.</p>\n         ',
    ),
  ),
})

export type CreateVpcConnectionResponseSchema = typeof CreateVpcConnectionResponseSchema.infer

export const DeleteClusterResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
    ),
  ),
  'State?': type(ClusterStateSchema).and(
    type('unknown').describe(
      '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
    ),
  ),
})

export type DeleteClusterResponseSchema = typeof DeleteClusterResponseSchema.infer

export const DeleteClusterPolicyResponseSchema = type({})

export type DeleteClusterPolicyResponseSchema = typeof DeleteClusterPolicyResponseSchema.infer

export const DeleteConfigurationResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies an MSK configuration.</p>\n         ',
    ),
  ),
  'State?': type(ConfigurationStateSchema).and(
    type('unknown').describe(
      '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
    ),
  ),
})

export type DeleteConfigurationResponseSchema = typeof DeleteConfigurationResponseSchema.infer

export const DeleteVpcConnectionResponseSchema = type({
  'VpcConnectionArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies an MSK VPC connection.</p>\n         ',
    ),
  ),
  'State?': type(VpcConnectionStateSchema).and(
    type('unknown').describe('\n            <p>The state of the VPC connection.</p>\n         '),
  ),
})

export type DeleteVpcConnectionResponseSchema = typeof DeleteVpcConnectionResponseSchema.infer

export const BrokerSoftwareInfoSchema = type({
  'ConfigurationArn?': type(StringSchema).and(
    type('unknown').describe(
      "\n            <p>The Amazon Resource Name (ARN) of the configuration used for the cluster. This field isn't visible in this preview release.</p>\n         ",
    ),
  ),
  'ConfigurationRevision?': type(LongSchema).and(
    type('unknown').describe(
      "\n            <p>The revision of the configuration to use. This field isn't visible in this preview release.</p>\n         ",
    ),
  ),
  'KafkaVersion?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The version of Apache Kafka.</p>\n         '),
  ),
}).describe(
  '\n            <p>Information about the current software installed on the cluster.</p>\n         ',
)

export type BrokerSoftwareInfoSchema = typeof BrokerSoftwareInfoSchema.infer

export const JmxExporterSchema = type({
  EnabledInBroker: type(BooleanSchema).and(
    type('unknown').describe(
      '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
    ),
  ),
}).describe(
  '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
)

export type JmxExporterSchema = typeof JmxExporterSchema.infer

export const NodeExporterSchema = type({
  EnabledInBroker: type(BooleanSchema).and(
    type('unknown').describe(
      '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
    ),
  ),
}).describe(
  '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
)

export type NodeExporterSchema = typeof NodeExporterSchema.infer

export const PrometheusSchema = type({
  'JmxExporter?': type(JmxExporterSchema).and(
    type('unknown').describe(
      '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
    ),
  ),
  'NodeExporter?': type(NodeExporterSchema).and(
    type('unknown').describe(
      '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Prometheus settings.</p>\n         ')

export type PrometheusSchema = typeof PrometheusSchema.infer

export const OpenMonitoringSchema = type({
  Prometheus: type(PrometheusSchema).and(
    type('unknown').describe('\n            <p>Prometheus settings.</p>\n         '),
  ),
}).describe('\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ')

export type OpenMonitoringSchema = typeof OpenMonitoringSchema.infer

export const StateInfoSchema = type({
  'Code?': type(StringSchema).and('unknown'),
  'Message?': type(StringSchema).and('unknown'),
})

export type StateInfoSchema = typeof StateInfoSchema.infer

export const ClusterInfoSchema = type({
  'ActiveOperationArn?': type(StringSchema).and(
    type('unknown').describe('\n            <p>Arn of active cluster operation.</p>\n         '),
  ),
  'BrokerNodeGroupInfo?': type(BrokerNodeGroupInfoSchema).and(
    type('unknown').describe('\n            <p>Information about the broker nodes.</p>\n         '),
  ),
  'ClientAuthentication?': type(ClientAuthenticationSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all client authentication information.</p>\n         ',
    ),
  ),
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies the cluster.</p>\n         ',
    ),
  ),
  'ClusterName?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The name of the cluster.</p>\n         '),
  ),
  'CreationTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '\n            <p>The time when the cluster was created.</p>\n         ',
    ),
  ),
  'CurrentBrokerSoftwareInfo?': type(BrokerSoftwareInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Information about the version of software currently deployed on the Apache Kafka brokers in the cluster.</p>\n         ',
    ),
  ),
  'CurrentVersion?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The current version of the MSK cluster.</p>\n         ',
    ),
  ),
  'EncryptionInfo?': type(EncryptionInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all encryption-related information.</p>\n         ',
    ),
  ),
  'EnhancedMonitoring?': type(EnhancedMonitoringSchema).and(
    type('unknown').describe(
      '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
    ),
  ),
  'OpenMonitoring?': type(OpenMonitoringSchema).and(
    type('unknown').describe(
      '\n            <p>Settings for open monitoring using Prometheus.</p>\n         ',
    ),
  ),
  'LoggingInfo?': type(LoggingInfoSchema).and('unknown'),
  'NumberOfBrokerNodes?': type(IntegerSchema).and(
    type('unknown').describe(
      '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
    ),
  ),
  'State?': type(ClusterStateSchema).and(
    type('unknown').describe(
      '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
    ),
  ),
  'StateInfo?': type(StateInfoSchema).and('unknown'),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe('\n            <p>Tags attached to the cluster.</p>\n         '),
  ),
  'ZookeeperConnectString?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The connection string to use to connect to the Apache ZooKeeper cluster.</p>\n         ',
    ),
  ),
  'ZookeeperConnectStringTls?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The connection string to use to connect to zookeeper cluster on Tls port.</p>\n         ',
    ),
  ),
  'StorageMode?': type(StorageModeSchema).and(
    type('unknown').describe(
      '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Returns information about a cluster.</p>\n         ')

export type ClusterInfoSchema = typeof ClusterInfoSchema.infer

export const DescribeClusterResponseSchema = type({
  'ClusterInfo?': type(ClusterInfoSchema).and(
    type('unknown').describe('\n            <p>The cluster information.</p>\n         '),
  ),
})

export type DescribeClusterResponseSchema = typeof DescribeClusterResponseSchema.infer

export const ProvisionedSchema = type({
  BrokerNodeGroupInfo: type(BrokerNodeGroupInfoSchema).and(
    type('unknown').describe('\n            <p>Information about the brokers.</p>\n         '),
  ),
  'CurrentBrokerSoftwareInfo?': type(BrokerSoftwareInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Information about the Apache Kafka version deployed on the brokers.</p>\n         ',
    ),
  ),
  'ClientAuthentication?': type(ClientAuthenticationSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all client authentication information.</p>\n         ',
    ),
  ),
  'EncryptionInfo?': type(EncryptionInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all encryption-related information.</p>\n         ',
    ),
  ),
  'EnhancedMonitoring?': type(EnhancedMonitoringSchema).and(
    type('unknown').describe(
      '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
    ),
  ),
  'OpenMonitoring?': type(OpenMonitoringInfoSchema).and(
    type('unknown').describe('\n            <p>The settings for open monitoring.</p>\n         '),
  ),
  'LoggingInfo?': type(LoggingInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Log delivery information for the cluster.</p>\n         ',
    ),
  ),
  NumberOfBrokerNodes: type(IntegerMin1Max15Schema).and(
    type('unknown').describe(
      '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
    ),
  ),
  'ZookeeperConnectString?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The connection string to use to connect to the Apache ZooKeeper cluster.</p>\n         ',
    ),
  ),
  'ZookeeperConnectStringTls?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The connection string to use to connect to the Apache ZooKeeper cluster on a TLS port.</p>\n         ',
    ),
  ),
  'StorageMode?': type(StorageModeSchema).and(
    type('unknown').describe(
      '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Provisioned cluster.</p>\n         ')

export type ProvisionedSchema = typeof ProvisionedSchema.infer

export const ServerlessSchema = type({
  VpcConfigs: type(ListOfVpcConfigSchema).and(
    type('unknown').describe(
      '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
    ),
  ),
  'ClientAuthentication?': type(ServerlessClientAuthenticationSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all client authentication information.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Serverless cluster.</p>\n         ')

export type ServerlessSchema = typeof ServerlessSchema.infer

export const ClusterSchema = type({
  'ActiveOperationArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies a cluster operation.</p>\n         ',
    ),
  ),
  'ClusterType?': type(ClusterTypeSchema).and(
    type('unknown').describe('\n            <p>Cluster Type.</p>\n         '),
  ),
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies the cluster.</p>\n         ',
    ),
  ),
  'ClusterName?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The name of the cluster.</p>\n         '),
  ),
  'CreationTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '\n            <p>The time when the cluster was created.</p>\n         ',
    ),
  ),
  'CurrentVersion?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The current version of the MSK cluster.</p>\n         ',
    ),
  ),
  'State?': type(ClusterStateSchema).and(
    type('unknown').describe(
      '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
    ),
  ),
  'StateInfo?': type(StateInfoSchema).and(
    type('unknown').describe(
      '\n            <p>State Info for the Amazon MSK cluster.</p>\n         ',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe('\n            <p>Tags attached to the cluster.</p>\n         '),
  ),
  'Provisioned?': type(ProvisionedSchema).and(
    type('unknown').describe(
      '\n            <p>Information about the provisioned cluster.</p>\n         ',
    ),
  ),
  'Serverless?': type(ServerlessSchema).and(
    type('unknown').describe(
      '\n            <p>Information about the serverless cluster.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Returns information about a cluster.</p>\n         ')

export type ClusterSchema = typeof ClusterSchema.infer

export const DescribeClusterV2ResponseSchema = type({
  'ClusterInfo?': type(ClusterSchema).and(
    type('unknown').describe('\n            <p>The cluster information.</p>\n         '),
  ),
})

export type DescribeClusterV2ResponseSchema = typeof DescribeClusterV2ResponseSchema.infer

export const ErrorInfoSchema = type({
  'ErrorCode?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>A number describing the error programmatically.</p>\n         ',
    ),
  ),
  'ErrorString?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>An optional field to provide more details about the error.</p>\n         ',
    ),
  ),
}).describe(
  '\n            <p>Returns information about an error state of the cluster.</p>\n         ',
)

export type ErrorInfoSchema = typeof ErrorInfoSchema.infer

export const ClusterOperationStepInfoSchema = type({
  'StepStatus?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The steps current status.</p>\n         '),
  ),
}).describe('\n            <p>State information about the operation step.</p>\n         ')

export type ClusterOperationStepInfoSchema = typeof ClusterOperationStepInfoSchema.infer

export const ClusterOperationStepSchema = type({
  'StepInfo?': type(ClusterOperationStepInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Information about the step and its status.</p>\n         ',
    ),
  ),
  'StepName?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The name of the step.</p>\n         '),
  ),
}).describe('\n            <p>Step taken during a cluster operation.</p>\n         ')

export type ClusterOperationStepSchema = typeof ClusterOperationStepSchema.infer

export const ListOfClusterOperationStepSchema = type(ClusterOperationStepSchema).array()

export type ListOfClusterOperationStepSchema = typeof ListOfClusterOperationStepSchema.infer

export const BrokerEBSVolumeInfoSchema = type({
  KafkaBrokerNodeId: type(StringSchema).and(
    type('unknown').describe('\n            <p>The ID of the broker to update.</p>\n         '),
  ),
  'ProvisionedThroughput?': type(ProvisionedThroughputSchema).and(
    type('unknown').describe(
      '\n            <p>EBS volume provisioned throughput information.</p>\n         ',
    ),
  ),
  'VolumeSizeGB?': type(IntegerSchema).and(
    type('unknown').describe('\n            <p>Size of the EBS volume to update.</p>\n         '),
  ),
}).describe(
  '\n            <p>Specifies the EBS volume upgrade information. The broker identifier must be set to the keyword ALL. This means the changes apply to all the brokers in the cluster.</p>\n         ',
)

export type BrokerEBSVolumeInfoSchema = typeof BrokerEBSVolumeInfoSchema.infer

export const ListOfBrokerEBSVolumeInfoSchema = type(BrokerEBSVolumeInfoSchema).array()

export type ListOfBrokerEBSVolumeInfoSchema = typeof ListOfBrokerEBSVolumeInfoSchema.infer

export const MutableClusterInfoSchema = type({
  'BrokerEBSVolumeInfo?': type(ListOfBrokerEBSVolumeInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Specifies the size of the EBS volume and the ID of the associated broker.</p>\n         ',
    ),
  ),
  'ConfigurationInfo?': type(ConfigurationInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Information about the changes in the configuration of the brokers.</p>\n         ',
    ),
  ),
  'NumberOfBrokerNodes?': type(IntegerSchema).and(
    type('unknown').describe(
      '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
    ),
  ),
  'EnhancedMonitoring?': type(EnhancedMonitoringSchema).and(
    type('unknown').describe(
      '\n            <p>Specifies which Apache Kafka metrics Amazon MSK gathers and sends to Amazon CloudWatch for this cluster.</p>\n         ',
    ),
  ),
  'OpenMonitoring?': type(OpenMonitoringSchema).and(
    type('unknown').describe('\n            <p>The settings for open monitoring.</p>\n         '),
  ),
  'KafkaVersion?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The Apache Kafka version.</p>\n            '),
  ),
  'LoggingInfo?': type(LoggingInfoSchema).and(
    type('unknown').describe(
      '\n            <p>You can configure your MSK cluster to send broker logs to different destination types. This is a container for the configuration details related to broker logs.</p>\n            ',
    ),
  ),
  'InstanceType?': type(StringMin5Max32Schema).and(
    type('unknown').describe(
      '\n            <p>Information about the Amazon MSK broker type.</p>\n            ',
    ),
  ),
  'ClientAuthentication?': type(ClientAuthenticationSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all client authentication information.</p>\n         ',
    ),
  ),
  'EncryptionInfo?': type(EncryptionInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all encryption-related information.</p>\n         ',
    ),
  ),
  'ConnectivityInfo?': type(ConnectivityInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Information about the broker access configuration.</p>\n         ',
    ),
  ),
  'StorageMode?': type(StorageModeSchema).and(
    type('unknown').describe(
      '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
    ),
  ),
}).describe(
  '\n            <p>Information about cluster attributes that can be updated via update APIs.</p>\n         ',
)

export type MutableClusterInfoSchema = typeof MutableClusterInfoSchema.infer

export const UserIdentityTypeSchema = type("'AWSACCOUNT' | 'AWSSERVICE'").describe(
  '\n            <p>The identity type of the requester that calls the API operation.</p>\n         ',
)

export type UserIdentityTypeSchema = typeof UserIdentityTypeSchema.infer

export const UserIdentitySchema = type({
  'Type?': type(UserIdentityTypeSchema).and(
    type('unknown').describe(
      '\n            <p>The identity type of the requester that calls the API operation.</p>\n         ',
    ),
  ),
  'PrincipalId?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>A unique identifier for the requester that calls the API operation.</p>\n         ',
    ),
  ),
}).describe(
  '\n            <p>Description of the requester that calls the API operation.</p>\n         ',
)

export type UserIdentitySchema = typeof UserIdentitySchema.infer

export const VpcConnectionInfoSchema = type({
  'VpcConnectionArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the VPC connection.</p>\n         ',
    ),
  ),
  'Owner?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The owner of the VPC Connection.</p>\n         '),
  ),
  'UserIdentity?': type(UserIdentitySchema).and(
    type('unknown').describe(
      '\n            <p>Description of the requester that calls the API operation.</p>\n         ',
    ),
  ),
  'CreationTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '\n            <p>The time when Amazon MSK creates the VPC Connnection.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Description of the VPC connection.</p>\n         ')

export type VpcConnectionInfoSchema = typeof VpcConnectionInfoSchema.infer

export const ClusterOperationInfoSchema = type({
  'ClientRequestId?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The ID of the API request that triggered this operation.</p>\n         ',
    ),
  ),
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe('\n            <p>ARN of the cluster.</p>\n         '),
  ),
  'CreationTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '\n            <p>The time that the operation was created.</p>\n         ',
    ),
  ),
  'EndTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '\n            <p>The time at which the operation finished.</p>\n         ',
    ),
  ),
  'ErrorInfo?': type(ErrorInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Describes the error if the operation fails.</p>\n         ',
    ),
  ),
  'OperationArn?': type(StringSchema).and(
    type('unknown').describe('\n            <p>ARN of the cluster operation.</p>\n         '),
  ),
  'OperationState?': type(StringSchema).and(
    type('unknown').describe('\n            <p>State of the cluster operation.</p>\n         '),
  ),
  'OperationSteps?': type(ListOfClusterOperationStepSchema).and(
    type('unknown').describe(
      '\n            <p>Steps completed during the operation.</p>\n         ',
    ),
  ),
  'OperationType?': type(StringSchema).and(
    type('unknown').describe('\n            <p>Type of the cluster operation.</p>\n         '),
  ),
  'SourceClusterInfo?': type(MutableClusterInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Information about cluster attributes before a cluster is updated.</p>\n         ',
    ),
  ),
  'TargetClusterInfo?': type(MutableClusterInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Information about cluster attributes after a cluster is updated.</p>\n         ',
    ),
  ),
  'VpcConnectionInfo?': type(VpcConnectionInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Description of the VPC connection for CreateVpcConnection and DeleteVpcConnection operations.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Returns information about a cluster operation.</p>\n         ')

export type ClusterOperationInfoSchema = typeof ClusterOperationInfoSchema.infer

export const DescribeClusterOperationResponseSchema = type({
  'ClusterOperationInfo?': type(ClusterOperationInfoSchema).and(
    type('unknown').describe('\n            <p>Cluster operation information</p>\n         '),
  ),
})

export type DescribeClusterOperationResponseSchema =
  typeof DescribeClusterOperationResponseSchema.infer

export const ClusterOperationV2ProvisionedSchema = type({
  'OperationSteps?': type(ListOfClusterOperationStepSchema).and(
    type('unknown').describe('\n            <p>Steps completed during the operation.</p>'),
  ),
  'SourceClusterInfo?': type(MutableClusterInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Information about cluster attributes before a cluster is updated.</p>',
    ),
  ),
  'TargetClusterInfo?': type(MutableClusterInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Information about cluster attributes after a cluster is updated.</p>',
    ),
  ),
  'VpcConnectionInfo?': type(VpcConnectionInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Description of the VPC connection for CreateVpcConnection and DeleteVpcConnection operations.</p>',
    ),
  ),
}).describe('\n            <p>Returns information about a provisioned cluster operation.</p>')

export type ClusterOperationV2ProvisionedSchema = typeof ClusterOperationV2ProvisionedSchema.infer

export const VpcConnectionInfoServerlessSchema = type({
  'CreationTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '\n            <p>The time when Amazon MSK creates the VPC Connnection.</p>',
    ),
  ),
  'Owner?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The owner of the VPC Connection.</p>'),
  ),
  'UserIdentity?': type(UserIdentitySchema).and(
    type('unknown').describe(
      '\n            <p>Description of the requester that calls the API operation.</p>',
    ),
  ),
  'VpcConnectionArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the VPC connection.</p>',
    ),
  ),
}).describe('Description of the VPC connection.')

export type VpcConnectionInfoServerlessSchema = typeof VpcConnectionInfoServerlessSchema.infer

export const ClusterOperationV2ServerlessSchema = type({
  'VpcConnectionInfo?': type(VpcConnectionInfoServerlessSchema).and(
    type('unknown').describe(
      '\n            <p>Description of the VPC connection for CreateVpcConnection and DeleteVpcConnection operations.</p>',
    ),
  ),
}).describe('\n            <p>Returns information about a serverless cluster operation.</p>')

export type ClusterOperationV2ServerlessSchema = typeof ClusterOperationV2ServerlessSchema.infer

export const ClusterOperationV2Schema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe('\n            <p>ARN of the cluster.</p>'),
  ),
  'ClusterType?': type(ClusterTypeSchema).and(
    type('unknown').describe('\n            <p>Type of the backend cluster.</p>'),
  ),
  'StartTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe('\n            <p>The time at which operation was started.</p>'),
  ),
  'EndTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe('\n            <p>The time at which the operation finished.</p>'),
  ),
  'ErrorInfo?': type(ErrorInfoSchema).and(
    type('unknown').describe(
      '\n            <p>If cluster operation failed from an error, it describes the error.</p>',
    ),
  ),
  'OperationArn?': type(StringSchema).and(
    type('unknown').describe('\n            <p>ARN of the cluster operation.</p>'),
  ),
  'OperationState?': type(StringSchema).and(
    type('unknown').describe('\n            <p>State of the cluster operation.</p>'),
  ),
  'OperationType?': type(StringSchema).and(
    type('unknown').describe('\n            <p>Type of the cluster operation.</p>'),
  ),
  'Provisioned?': type(ClusterOperationV2ProvisionedSchema).and(
    type('unknown').describe('\n            <p>Properties of a provisioned cluster.</p>'),
  ),
  'Serverless?': type(ClusterOperationV2ServerlessSchema).and(
    type('unknown').describe('\n            <p>Properties of a serverless cluster.</p>'),
  ),
}).describe('\n            <p>Returns information about a cluster operation.</p>')

export type ClusterOperationV2Schema = typeof ClusterOperationV2Schema.infer

export const DescribeClusterOperationV2ResponseSchema = type({
  'ClusterOperationInfo?': type(ClusterOperationV2Schema).and(
    type('unknown').describe('\n            <p>Cluster operation information</p>'),
  ),
})

export type DescribeClusterOperationV2ResponseSchema =
  typeof DescribeClusterOperationV2ResponseSchema.infer

export const DescribeConfigurationResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
    ),
  ),
  'CreationTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '\n            <p>The time when the configuration was created.</p>\n         ',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The description of the configuration.</p>\n         ',
    ),
  ),
  'KafkaVersions?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
    ),
  ),
  'LatestRevision?': type(ConfigurationRevisionSchema).and(
    type('unknown').describe(
      '\n            <p>Latest revision of the configuration.</p>\n         ',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The name of the configuration.</p>\n         '),
  ),
  'State?': type(ConfigurationStateSchema).and(
    type('unknown').describe(
      '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
    ),
  ),
})

export type DescribeConfigurationResponseSchema = typeof DescribeConfigurationResponseSchema.infer

export const BlobSchema = type('string')

export type BlobSchema = typeof BlobSchema.infer

export const DescribeConfigurationRevisionResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
    ),
  ),
  'CreationTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '\n            <p>The time when the configuration was created.</p>\n         ',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The description of the configuration.</p>\n         ',
    ),
  ),
  'Revision?': type(LongSchema).and(
    type('unknown').describe('\n            <p>The revision number.</p>\n         '),
  ),
  'ServerProperties?': type(BlobSchema).and(
    type('unknown').describe(
      '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
    ),
  ),
})

export type DescribeConfigurationRevisionResponseSchema =
  typeof DescribeConfigurationRevisionResponseSchema.infer

export const DescribeVpcConnectionResponseSchema = type({
  'VpcConnectionArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies a MSK VPC connection.</p>\n   ',
    ),
  ),
  'TargetClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies an MSK cluster.</p>\n   ',
    ),
  ),
  'State?': type(VpcConnectionStateSchema).and(
    type('unknown').describe('\n            <p>The state of VPC connection.</p>\n   '),
  ),
  'Authentication?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The authentication type of VPC connection.</p>\n   ',
    ),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The VPC Id for the VPC connection.</p>\n   '),
  ),
  'Subnets?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>The list of subnets for the VPC connection.</p>\n   ',
    ),
  ),
  'SecurityGroups?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>The list of security groups for the VPC connection.</p>\n   ',
    ),
  ),
  'CreationTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe('\n            <p>The creation time of the VPC connection.</p>\n   '),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>A map of tags for the VPC connection.</p>\n         ',
    ),
  ),
})

export type DescribeVpcConnectionResponseSchema = typeof DescribeVpcConnectionResponseSchema.infer

export const BatchDisassociateScramSecretResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
    ),
  ),
  'UnprocessedScramSecrets?': type(ListOfUnprocessedScramSecretSchema).and(
    type('unknown').describe(
      '\n            <p>List of errors when disassociating secrets to cluster.</p>\n         ',
    ),
  ),
})

export type BatchDisassociateScramSecretResponseSchema =
  typeof BatchDisassociateScramSecretResponseSchema.infer

export const GetBootstrapBrokersResponseSchema = type({
  'BootstrapBrokerString?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>A string containing one or more hostname:port pairs.</p>\n         ',
    ),
  ),
  'BootstrapBrokerStringTls?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>A string containing one or more DNS names (or IP) and TLS port pairs.</p>\n         ',
    ),
  ),
  'BootstrapBrokerStringSaslScram?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>A string containing one or more DNS names (or IP) and Sasl Scram port pairs.</p>\n         ',
    ),
  ),
  'BootstrapBrokerStringSaslIam?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>A string that contains one or more DNS names (or IP addresses) and SASL IAM port pairs.</p>\n         ',
    ),
  ),
  'BootstrapBrokerStringPublicTls?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>A string containing one or more DNS names (or IP) and TLS port pairs.</p>\n         ',
    ),
  ),
  'BootstrapBrokerStringPublicSaslScram?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>A string containing one or more DNS names (or IP) and Sasl Scram port pairs.</p>\n         ',
    ),
  ),
  'BootstrapBrokerStringPublicSaslIam?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>A string that contains one or more DNS names (or IP addresses) and SASL IAM port pairs.</p>\n         ',
    ),
  ),
  'BootstrapBrokerStringVpcConnectivityTls?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>A string containing one or more DNS names (or IP) and TLS port pairs for VPC connectivity.</p>\n         ',
    ),
  ),
  'BootstrapBrokerStringVpcConnectivitySaslScram?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>A string containing one or more DNS names (or IP) and SASL/SCRAM port pairs for VPC connectivity.</p>\n         ',
    ),
  ),
  'BootstrapBrokerStringVpcConnectivitySaslIam?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>A string containing one or more DNS names (or IP) and SASL/IAM port pairs for VPC connectivity.</p>\n         ',
    ),
  ),
})

export type GetBootstrapBrokersResponseSchema = typeof GetBootstrapBrokersResponseSchema.infer

export const CompatibleKafkaVersionSchema = type({
  'SourceVersion?': type(StringSchema).and(
    type('unknown').describe('\n            <p>An Apache Kafka version.</p>\n            '),
  ),
  'TargetVersions?': type(ListOfStringSchema).and(
    type('unknown').describe('\n            <p>A list of Apache Kafka versions.</p>\n            '),
  ),
}).describe(
  '\n            <p>Contains source Apache Kafka versions and compatible target Apache Kafka versions.</p>\n        ',
)

export type CompatibleKafkaVersionSchema = typeof CompatibleKafkaVersionSchema.infer

export const ListOfCompatibleKafkaVersionSchema = type(CompatibleKafkaVersionSchema).array()

export type ListOfCompatibleKafkaVersionSchema = typeof ListOfCompatibleKafkaVersionSchema.infer

export const GetCompatibleKafkaVersionsResponseSchema = type({
  'CompatibleKafkaVersions?': type(ListOfCompatibleKafkaVersionSchema).and(
    type('unknown').describe(
      '\n            <p>A list of CompatibleKafkaVersion objects.</p>\n            ',
    ),
  ),
})

export type GetCompatibleKafkaVersionsResponseSchema =
  typeof GetCompatibleKafkaVersionsResponseSchema.infer

export const GetClusterPolicyResponseSchema = type({
  'CurrentVersion?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The version of cluster policy.</p>\n            '),
  ),
  'Policy?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The cluster policy.</p>\n            '),
  ),
})

export type GetClusterPolicyResponseSchema = typeof GetClusterPolicyResponseSchema.infer

export const ListOfClusterOperationInfoSchema = type(ClusterOperationInfoSchema).array()

export type ListOfClusterOperationInfoSchema = typeof ListOfClusterOperationInfoSchema.infer

export const ListClusterOperationsResponseSchema = type({
  'ClusterOperationInfoList?': type(ListOfClusterOperationInfoSchema).and(
    type('unknown').describe(
      '\n            <p>An array of cluster operation information objects.</p>\n         ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>If the response of ListClusterOperations is truncated, it returns a NextToken in the response. This Nexttoken should be sent in the subsequent request to ListClusterOperations.</p>\n         ',
    ),
  ),
})

export type ListClusterOperationsResponseSchema = typeof ListClusterOperationsResponseSchema.infer

export const ClusterOperationV2SummarySchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe('\n            <p>ARN of the cluster.</p>'),
  ),
  'ClusterType?': type(ClusterTypeSchema).and(
    type('unknown').describe('\n            <p>Type of the backend cluster.</p>'),
  ),
  'StartTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe('\n            <p>The time at which operation was started.</p>'),
  ),
  'EndTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe('\n            <p>The time at which the operation finished.</p>'),
  ),
  'OperationArn?': type(StringSchema).and(
    type('unknown').describe('\n            <p>ARN of the cluster operation.</p>'),
  ),
  'OperationState?': type(StringSchema).and(
    type('unknown').describe('\n            <p>State of the cluster operation.</p>'),
  ),
  'OperationType?': type(StringSchema).and(
    type('unknown').describe('\n            <p>Type of the cluster operation.</p>'),
  ),
}).describe('\n            <p>Returns information about a cluster operation.</p>')

export type ClusterOperationV2SummarySchema = typeof ClusterOperationV2SummarySchema.infer

export const ListOfClusterOperationV2SummarySchema = type(ClusterOperationV2SummarySchema).array()

export type ListOfClusterOperationV2SummarySchema =
  typeof ListOfClusterOperationV2SummarySchema.infer

export const ListClusterOperationsV2ResponseSchema = type({
  'ClusterOperationInfoList?': type(ListOfClusterOperationV2SummarySchema).and(
    type('unknown').describe(
      '\n            <p>An array of cluster operation information objects.</p>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>If the response of ListClusterOperationsV2 is truncated, it returns a NextToken in the response. This NextToken should be sent in the subsequent request to ListClusterOperationsV2.</p>',
    ),
  ),
})

export type ListClusterOperationsV2ResponseSchema =
  typeof ListClusterOperationsV2ResponseSchema.infer

export const ListOfClusterInfoSchema = type(ClusterInfoSchema).array()

export type ListOfClusterInfoSchema = typeof ListOfClusterInfoSchema.infer

export const ListClustersResponseSchema = type({
  'ClusterInfoList?': type(ListOfClusterInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Information on each of the MSK clusters in the response.</p>\n         ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The paginated results marker. When the result of a ListClusters operation is truncated, the call returns NextToken in the response. \n               To get another batch of clusters, provide this token in your next request.</p>\n         ',
    ),
  ),
})

export type ListClustersResponseSchema = typeof ListClustersResponseSchema.infer

export const ListOfClusterSchema = type(ClusterSchema).array()

export type ListOfClusterSchema = typeof ListOfClusterSchema.infer

export const ListClustersV2ResponseSchema = type({
  'ClusterInfoList?': type(ListOfClusterSchema).and(
    type('unknown').describe(
      '\n            <p>Information on each of the MSK clusters in the response.</p>\n         ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The paginated results marker. When the result of a ListClusters operation is truncated, the call returns NextToken in the response. \n               To get another batch of clusters, provide this token in your next request.</p>\n         ',
    ),
  ),
})

export type ListClustersV2ResponseSchema = typeof ListClustersV2ResponseSchema.infer

export const ListOfConfigurationRevisionSchema = type(ConfigurationRevisionSchema).array()

export type ListOfConfigurationRevisionSchema = typeof ListOfConfigurationRevisionSchema.infer

export const ListConfigurationRevisionsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('\n            <p>Paginated results marker.</p>\n         '),
  ),
  'Revisions?': type(ListOfConfigurationRevisionSchema).and(
    type('unknown').describe(
      '\n            <p>List of ConfigurationRevision objects.</p>\n         ',
    ),
  ),
})

export type ListConfigurationRevisionsResponseSchema =
  typeof ListConfigurationRevisionsResponseSchema.infer

export const ConfigurationSchema = type({
  Arn: type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
    ),
  ),
  CreationTime: type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '\n            <p>The time when the configuration was created.</p>\n         ',
    ),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The description of the configuration.</p>\n         ',
    ),
  ),
  KafkaVersions: type(ListOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>An array of the versions of Apache Kafka with which you can use this MSK configuration. You can use this configuration for an MSK cluster only if the Apache Kafka version specified for the cluster appears in this array.</p>\n         ',
    ),
  ),
  LatestRevision: type(ConfigurationRevisionSchema).and(
    type('unknown').describe(
      '\n            <p>Latest revision of the configuration.</p>\n         ',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe('\n            <p>The name of the configuration.</p>\n         '),
  ),
  State: type(ConfigurationStateSchema).and(
    type('unknown').describe(
      '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
    ),
  ),
}).describe('\n            <p>Represents an MSK Configuration.</p>\n         ')

export type ConfigurationSchema = typeof ConfigurationSchema.infer

export const ListOfConfigurationSchema = type(ConfigurationSchema).array()

export type ListOfConfigurationSchema = typeof ListOfConfigurationSchema.infer

export const ListConfigurationsResponseSchema = type({
  'Configurations?': type(ListOfConfigurationSchema).and(
    type('unknown').describe('\n            <p>An array of MSK configurations.</p>\n         '),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The paginated results marker. When the result of a ListConfigurations operation is truncated, the call returns NextToken in the response. \n               To get another batch of configurations, provide this token in your next request.</p>\n         ',
    ),
  ),
})

export type ListConfigurationsResponseSchema = typeof ListConfigurationsResponseSchema.infer

export const KafkaVersionStatusSchema = type("'ACTIVE' | 'DEPRECATED'")

export type KafkaVersionStatusSchema = typeof KafkaVersionStatusSchema.infer

export const KafkaVersionSchema = type({
  'Version?': type(StringSchema).and('unknown'),
  'Status?': type(KafkaVersionStatusSchema).and('unknown'),
})

export type KafkaVersionSchema = typeof KafkaVersionSchema.infer

export const ListOfKafkaVersionSchema = type(KafkaVersionSchema).array()

export type ListOfKafkaVersionSchema = typeof ListOfKafkaVersionSchema.infer

export const ListKafkaVersionsResponseSchema = type({
  'KafkaVersions?': type(ListOfKafkaVersionSchema).and('unknown'),
  'NextToken?': type(StringSchema).and('unknown'),
})

export type ListKafkaVersionsResponseSchema = typeof ListKafkaVersionsResponseSchema.infer

export const DoubleSchema = type('number')

export type DoubleSchema = typeof DoubleSchema.infer

export const BrokerNodeInfoSchema = type({
  'AttachedENIId?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The attached elastic network interface of the broker.</p>\n         ',
    ),
  ),
  'BrokerId?': type(DoubleSchema).and(
    type('unknown').describe('\n            <p>The ID of the broker.</p>\n         '),
  ),
  'ClientSubnet?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The client subnet to which this broker node belongs.</p>\n         ',
    ),
  ),
  'ClientVpcIpAddress?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The virtual private cloud (VPC) of the client.</p>\n         ',
    ),
  ),
  'CurrentBrokerSoftwareInfo?': type(BrokerSoftwareInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Information about the version of software currently deployed on the Apache Kafka brokers in the cluster.</p>\n         ',
    ),
  ),
  'Endpoints?': type(ListOfStringSchema).and(
    type('unknown').describe('\n            <p>Endpoints for accessing the broker.</p>\n         '),
  ),
}).describe('\n            <p>BrokerNodeInfo</p>\n         ')

export type BrokerNodeInfoSchema = typeof BrokerNodeInfoSchema.infer

export const NodeTypeSchema = type("'BROKER'").describe(
  '\n            <p>The broker or Zookeeper node.</p>\n         ',
)

export type NodeTypeSchema = typeof NodeTypeSchema.infer

export const ZookeeperNodeInfoSchema = type({
  'AttachedENIId?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The attached elastic network interface of the broker.</p>\n         ',
    ),
  ),
  'ClientVpcIpAddress?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The virtual private cloud (VPC) IP address of the client.</p>\n         ',
    ),
  ),
  'Endpoints?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>Endpoints for accessing the ZooKeeper.</p>\n         ',
    ),
  ),
  'ZookeeperId?': type(DoubleSchema).and(
    type('unknown').describe('\n            <p>The role-specific ID for Zookeeper.</p>\n         '),
  ),
  'ZookeeperVersion?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The version of Zookeeper.</p>\n         '),
  ),
}).describe('\n            <p>Zookeeper node information.</p>\n         ')

export type ZookeeperNodeInfoSchema = typeof ZookeeperNodeInfoSchema.infer

export const NodeInfoSchema = type({
  'AddedToClusterTime?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The start time.</p>\n         '),
  ),
  'BrokerNodeInfo?': type(BrokerNodeInfoSchema).and(
    type('unknown').describe('\n            <p>The broker node info.</p>\n         '),
  ),
  'InstanceType?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The instance type.</p>\n         '),
  ),
  'NodeARN?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the node.</p>\n         ',
    ),
  ),
  'NodeType?': type(NodeTypeSchema).and(
    type('unknown').describe('\n            <p>The node type.</p>\n         '),
  ),
  'ZookeeperNodeInfo?': type(ZookeeperNodeInfoSchema).and(
    type('unknown').describe('\n            <p>The ZookeeperNodeInfo.</p>\n         '),
  ),
}).describe('\n            <p>The node information object.</p>\n         ')

export type NodeInfoSchema = typeof NodeInfoSchema.infer

export const ListOfNodeInfoSchema = type(NodeInfoSchema).array()

export type ListOfNodeInfoSchema = typeof ListOfNodeInfoSchema.infer

export const ListNodesResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The paginated results marker. When the result of a ListNodes operation is truncated, the call returns NextToken in the response. \n               To get another batch of nodes, provide this token in your next request.</p>\n         ',
    ),
  ),
  'NodeInfoList?': type(ListOfNodeInfoSchema).and(
    type('unknown').describe('\n            <p>List containing a NodeInfo object.</p>\n         '),
  ),
})

export type ListNodesResponseSchema = typeof ListNodesResponseSchema.infer

export const ListScramSecretsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('\n            <p>Paginated results marker.</p>\n         '),
  ),
  'SecretArnList?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>The list of scram secrets associated with the cluster.</p>\n         ',
    ),
  ),
})

export type ListScramSecretsResponseSchema = typeof ListScramSecretsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>The key-value pair for the resource tag.</p>\n         ',
    ),
  ),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const ClientVpcConnectionSchema = type({
  'Authentication?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>Information about the auth scheme of Vpc Connection.</p>\n         ',
    ),
  ),
  'CreationTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '\n            <p>Creation time of the Vpc Connection.</p>\n         ',
    ),
  ),
  'State?': type(VpcConnectionStateSchema).and(
    type('unknown').describe('\n            <p>State of the Vpc Connection.</p>\n         '),
  ),
  VpcConnectionArn: type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The ARN that identifies the Vpc Connection.</p>\n         ',
    ),
  ),
  'Owner?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The Owner of the Vpc Connection.</p>\n         '),
  ),
}).describe('\n            <p>The client VPC connection object.</p>\n         ')

export type ClientVpcConnectionSchema = typeof ClientVpcConnectionSchema.infer

export const ListOfClientVpcConnectionSchema = type(ClientVpcConnectionSchema).array()

export type ListOfClientVpcConnectionSchema = typeof ListOfClientVpcConnectionSchema.infer

export const ListClientVpcConnectionsResponseSchema = type({
  'ClientVpcConnections?': type(ListOfClientVpcConnectionSchema).and(
    type('unknown').describe('\n            <p>List of client VPC connections.</p>\n         '),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The paginated results marker. When the result of a ListClientVpcConnections operation is truncated, the call returns NextToken in the response. \n               To get another batch of configurations, provide this token in your next request.</p>\n         ',
    ),
  ),
})

export type ListClientVpcConnectionsResponseSchema =
  typeof ListClientVpcConnectionsResponseSchema.infer

export const VpcConnectionSchema = type({
  VpcConnectionArn: type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The ARN that identifies the Vpc Connection.</p>\n         ',
    ),
  ),
  TargetClusterArn: type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The ARN that identifies the Cluster which the Vpc Connection belongs to.</p>\n         ',
    ),
  ),
  'CreationTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '\n            <p>Creation time of the Vpc Connection.</p>\n         ',
    ),
  ),
  'Authentication?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>Information about the auth scheme of Vpc Connection.</p>\n         ',
    ),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The vpcId that belongs to the Vpc Connection.</p>\n         ',
    ),
  ),
  'State?': type(VpcConnectionStateSchema).and(
    type('unknown').describe('\n            <p>State of the Vpc Connection.</p>\n         '),
  ),
}).describe('\n            <p>The VPC connection object.</p>\n         ')

export type VpcConnectionSchema = typeof VpcConnectionSchema.infer

export const ListOfVpcConnectionSchema = type(VpcConnectionSchema).array()

export type ListOfVpcConnectionSchema = typeof ListOfVpcConnectionSchema.infer

export const ListVpcConnectionsResponseSchema = type({
  'VpcConnections?': type(ListOfVpcConnectionSchema).and(
    type('unknown').describe('\n            <p>List of VPC connections.</p>\n         '),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The paginated results marker. When the result of a ListClientVpcConnections operation is truncated, the call returns NextToken in the response. \n               To get another batch of configurations, provide this token in your next request.</p>\n         ',
    ),
  ),
})

export type ListVpcConnectionsResponseSchema = typeof ListVpcConnectionsResponseSchema.infer

export const RejectClientVpcConnectionResponseSchema = type({})

export type RejectClientVpcConnectionResponseSchema =
  typeof RejectClientVpcConnectionResponseSchema.infer

export const PutClusterPolicyResponseSchema = type({
  'CurrentVersion?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The policy version.</p>\n         '),
  ),
})

export type PutClusterPolicyResponseSchema = typeof PutClusterPolicyResponseSchema.infer

export const RebootBrokerResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
    ),
  ),
  'ClusterOperationArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
    ),
  ),
})

export type RebootBrokerResponseSchema = typeof RebootBrokerResponseSchema.infer

export const UpdateBrokerCountResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
    ),
  ),
  'ClusterOperationArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
    ),
  ),
})

export type UpdateBrokerCountResponseSchema = typeof UpdateBrokerCountResponseSchema.infer

export const UpdateBrokerTypeResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
    ),
  ),
  'ClusterOperationArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
    ),
  ),
})

export type UpdateBrokerTypeResponseSchema = typeof UpdateBrokerTypeResponseSchema.infer

export const UpdateBrokerStorageResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
    ),
  ),
  'ClusterOperationArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
    ),
  ),
})

export type UpdateBrokerStorageResponseSchema = typeof UpdateBrokerStorageResponseSchema.infer

export const UpdateConfigurationResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
    ),
  ),
  'LatestRevision?': type(ConfigurationRevisionSchema).and(
    type('unknown').describe(
      '\n            <p>Latest revision of the configuration.</p>\n         ',
    ),
  ),
})

export type UpdateConfigurationResponseSchema = typeof UpdateConfigurationResponseSchema.infer

export const UpdateConnectivityResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
    ),
  ),
  'ClusterOperationArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
    ),
  ),
})

export type UpdateConnectivityResponseSchema = typeof UpdateConnectivityResponseSchema.infer

export const UpdateClusterConfigurationResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
    ),
  ),
  'ClusterOperationArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
    ),
  ),
})

export type UpdateClusterConfigurationResponseSchema =
  typeof UpdateClusterConfigurationResponseSchema.infer

export const UpdateClusterKafkaVersionResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n            ',
    ),
  ),
  'ClusterOperationArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n            ',
    ),
  ),
})

export type UpdateClusterKafkaVersionResponseSchema =
  typeof UpdateClusterKafkaVersionResponseSchema.infer

export const UpdateMonitoringResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
    ),
  ),
  'ClusterOperationArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
    ),
  ),
})

export type UpdateMonitoringResponseSchema = typeof UpdateMonitoringResponseSchema.infer

export const UpdateSecurityResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
    ),
  ),
  'ClusterOperationArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
    ),
  ),
})

export type UpdateSecurityResponseSchema = typeof UpdateSecurityResponseSchema.infer

export const UpdateStorageResponseSchema = type({
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
    ),
  ),
  'ClusterOperationArn?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
    ),
  ),
})

export type UpdateStorageResponseSchema = typeof UpdateStorageResponseSchema.infer

export const BatchAssociateScramSecretRequestSchema = type({
  SecretArnList: type(ListOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Associates sasl scram secrets to cluster.</p>\n         ')

export type BatchAssociateScramSecretRequestSchema =
  typeof BatchAssociateScramSecretRequestSchema.infer

export const ProvisionedRequestSchema = type({
  BrokerNodeGroupInfo: type(BrokerNodeGroupInfoSchema).and(
    type('unknown').describe('\n            <p>Information about the brokers.</p>\n         '),
  ),
  'ClientAuthentication?': type(ClientAuthenticationSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all client authentication information.</p>\n         ',
    ),
  ),
  'ConfigurationInfo?': type(ConfigurationInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Represents the configuration that you want Amazon MSK to use for the brokers in a cluster.</p>\n         ',
    ),
  ),
  'EncryptionInfo?': type(EncryptionInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all encryption-related information.</p>\n         ',
    ),
  ),
  'EnhancedMonitoring?': type(EnhancedMonitoringSchema).and(
    type('unknown').describe(
      '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
    ),
  ),
  'OpenMonitoring?': type(OpenMonitoringInfoSchema).and(
    type('unknown').describe('\n            <p>The settings for open monitoring.</p>\n         '),
  ),
  KafkaVersion: type(StringMin1Max128Schema).and(
    type('unknown').describe(
      '\n            <p>The Apache Kafka version that you want for the cluster.</p>\n         ',
    ),
  ),
  'LoggingInfo?': type(LoggingInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Log delivery information for the cluster.</p>\n         ',
    ),
  ),
  NumberOfBrokerNodes: type(IntegerMin1Max15Schema).and(
    type('unknown').describe(
      '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
    ),
  ),
  'StorageMode?': type(StorageModeSchema).and(
    type('unknown').describe(
      '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Provisioned cluster request.</p>\n         ')

export type ProvisionedRequestSchema = typeof ProvisionedRequestSchema.infer

export const ServerlessRequestSchema = type({
  VpcConfigs: type(ListOfVpcConfigSchema).and(
    type('unknown').describe(
      '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
    ),
  ),
  'ClientAuthentication?': type(ServerlessClientAuthenticationSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all client authentication information.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Serverless cluster request.</p>\n         ')

export type ServerlessRequestSchema = typeof ServerlessRequestSchema.infer

export const StringMin1Max64Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type StringMin1Max64Schema = typeof StringMin1Max64Schema.infer

export const CreateClusterV2RequestSchema = type({
  ClusterName: type(StringMin1Max64Schema).and(
    type('unknown').describe('\n            <p>The name of the cluster.</p>\n         '),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>A map of tags that you want the cluster to have.</p>\n         ',
    ),
  ),
  'Provisioned?': type(ProvisionedRequestSchema).and(
    type('unknown').describe(
      '\n            <p>Information about the provisioned cluster.</p>\n         ',
    ),
  ),
  'Serverless?': type(ServerlessRequestSchema).and(
    type('unknown').describe(
      '\n            <p>Information about the serverless cluster.</p>\n         ',
    ),
  ),
})

export type CreateClusterV2RequestSchema = typeof CreateClusterV2RequestSchema.infer

export const CreateClusterRequestSchema = type({
  BrokerNodeGroupInfo: type(BrokerNodeGroupInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Information about the broker nodes in the cluster.</p>\n         ',
    ),
  ),
  'ClientAuthentication?': type(ClientAuthenticationSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all client authentication related information.</p>\n         ',
    ),
  ),
  ClusterName: type(StringMin1Max64Schema).and(
    type('unknown').describe('\n            <p>The name of the cluster.</p>\n         '),
  ),
  'ConfigurationInfo?': type(ConfigurationInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Represents the configuration that you want MSK to use for the brokers in a cluster.</p>\n         ',
    ),
  ),
  'EncryptionInfo?': type(EncryptionInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all encryption-related information.</p>\n         ',
    ),
  ),
  'EnhancedMonitoring?': type(EnhancedMonitoringSchema).and(
    type('unknown').describe(
      '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
    ),
  ),
  'OpenMonitoring?': type(OpenMonitoringInfoSchema).and(
    type('unknown').describe('\n            <p>The settings for open monitoring.</p>\n         '),
  ),
  KafkaVersion: type(StringMin1Max128Schema).and(
    type('unknown').describe('\n            <p>The version of Apache Kafka.</p>\n         '),
  ),
  'LoggingInfo?': type(LoggingInfoSchema).and('unknown'),
  NumberOfBrokerNodes: type(IntegerMin1Max15Schema).and(
    type('unknown').describe(
      '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>Create tags when creating the cluster.</p>\n         ',
    ),
  ),
  'StorageMode?': type(StorageModeSchema).and(
    type('unknown').describe(
      '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
    ),
  ),
})

export type CreateClusterRequestSchema = typeof CreateClusterRequestSchema.infer

export const CreateConfigurationRequestSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The description of the configuration.</p>\n         ',
    ),
  ),
  'KafkaVersions?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe('\n            <p>The name of the configuration.</p>\n         '),
  ),
  ServerProperties: type(BlobSchema).and(
    type('unknown').describe(
      '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
    ),
  ),
})

export type CreateConfigurationRequestSchema = typeof CreateConfigurationRequestSchema.infer

export const CreateVpcConnectionRequestSchema = type({
  TargetClusterArn: type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The cluster Amazon Resource Name (ARN) for the VPC connection.</p>\n         ',
    ),
  ),
  Authentication: type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The authentication type of VPC connection.</p>\n         ',
    ),
  ),
  VpcId: type(StringSchema).and(
    type('unknown').describe('\n            <p>The VPC ID of VPC connection.</p>\n         '),
  ),
  ClientSubnets: type(ListOfStringSchema).and(
    type('unknown').describe('\n            <p>The list of client subnets.</p>\n         '),
  ),
  SecurityGroups: type(ListOfStringSchema).and(
    type('unknown').describe('\n            <p>The list of security groups.</p>\n         '),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>A map of tags for the VPC connection.</p>\n         ',
    ),
  ),
})

export type CreateVpcConnectionRequestSchema = typeof CreateVpcConnectionRequestSchema.infer

export const DeleteClusterRequestSchema = type({})

export type DeleteClusterRequestSchema = typeof DeleteClusterRequestSchema.infer

export const DeleteClusterPolicyRequestSchema = type({})

export type DeleteClusterPolicyRequestSchema = typeof DeleteClusterPolicyRequestSchema.infer

export const DeleteConfigurationRequestSchema = type({})

export type DeleteConfigurationRequestSchema = typeof DeleteConfigurationRequestSchema.infer

export const DeleteVpcConnectionRequestSchema = type({})

export type DeleteVpcConnectionRequestSchema = typeof DeleteVpcConnectionRequestSchema.infer

export const DescribeClusterOperationRequestSchema = type({})

export type DescribeClusterOperationRequestSchema =
  typeof DescribeClusterOperationRequestSchema.infer

export const DescribeClusterOperationV2RequestSchema = type({})

export type DescribeClusterOperationV2RequestSchema =
  typeof DescribeClusterOperationV2RequestSchema.infer

export const DescribeClusterRequestSchema = type({})

export type DescribeClusterRequestSchema = typeof DescribeClusterRequestSchema.infer

export const DescribeClusterV2RequestSchema = type({})

export type DescribeClusterV2RequestSchema = typeof DescribeClusterV2RequestSchema.infer

export const DescribeConfigurationRequestSchema = type({})

export type DescribeConfigurationRequestSchema = typeof DescribeConfigurationRequestSchema.infer

export const DescribeConfigurationRevisionRequestSchema = type({})

export type DescribeConfigurationRevisionRequestSchema =
  typeof DescribeConfigurationRevisionRequestSchema.infer

export const DescribeVpcConnectionRequestSchema = type({})

export type DescribeVpcConnectionRequestSchema = typeof DescribeVpcConnectionRequestSchema.infer

export const BatchDisassociateScramSecretRequestSchema = type({
  SecretArnList: type(ListOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         ',
    ),
  ),
}).describe('\n            <p>Disassociates sasl scram secrets to cluster.</p>\n         ')

export type BatchDisassociateScramSecretRequestSchema =
  typeof BatchDisassociateScramSecretRequestSchema.infer

export const GetBootstrapBrokersRequestSchema = type({})

export type GetBootstrapBrokersRequestSchema = typeof GetBootstrapBrokersRequestSchema.infer

export const GetCompatibleKafkaVersionsRequestSchema = type({})

export type GetCompatibleKafkaVersionsRequestSchema =
  typeof GetCompatibleKafkaVersionsRequestSchema.infer

export const GetClusterPolicyRequestSchema = type({})

export type GetClusterPolicyRequestSchema = typeof GetClusterPolicyRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListClusterOperationsRequestSchema = type({})

export type ListClusterOperationsRequestSchema = typeof ListClusterOperationsRequestSchema.infer

export const ListClusterOperationsV2RequestSchema = type({})

export type ListClusterOperationsV2RequestSchema = typeof ListClusterOperationsV2RequestSchema.infer

export const ListClustersRequestSchema = type({})

export type ListClustersRequestSchema = typeof ListClustersRequestSchema.infer

export const ListClustersV2RequestSchema = type({})

export type ListClustersV2RequestSchema = typeof ListClustersV2RequestSchema.infer

export const ListConfigurationRevisionsRequestSchema = type({})

export type ListConfigurationRevisionsRequestSchema =
  typeof ListConfigurationRevisionsRequestSchema.infer

export const ListConfigurationsRequestSchema = type({})

export type ListConfigurationsRequestSchema = typeof ListConfigurationsRequestSchema.infer

export const ListKafkaVersionsRequestSchema = type({})

export type ListKafkaVersionsRequestSchema = typeof ListKafkaVersionsRequestSchema.infer

export const ListNodesRequestSchema = type({})

export type ListNodesRequestSchema = typeof ListNodesRequestSchema.infer

export const ListScramSecretsRequestSchema = type({})

export type ListScramSecretsRequestSchema = typeof ListScramSecretsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const ListClientVpcConnectionsRequestSchema = type({})

export type ListClientVpcConnectionsRequestSchema =
  typeof ListClientVpcConnectionsRequestSchema.infer

export const ListVpcConnectionsRequestSchema = type({})

export type ListVpcConnectionsRequestSchema = typeof ListVpcConnectionsRequestSchema.infer

export const RejectClientVpcConnectionRequestSchema = type({
  VpcConnectionArn: type(StringSchema).and(
    type('unknown').describe('\n            <p>The VPC connection ARN.</p>\n         '),
  ),
})

export type RejectClientVpcConnectionRequestSchema =
  typeof RejectClientVpcConnectionRequestSchema.infer

export const PutClusterPolicyRequestSchema = type({
  'CurrentVersion?': type(StringSchema).and(
    type('unknown').describe('\n            <p>The policy version.</p>\n         '),
  ),
  Policy: type(StringSchema).and(
    type('unknown').describe('\n            <p>The policy.</p>\n         '),
  ),
})

export type PutClusterPolicyRequestSchema = typeof PutClusterPolicyRequestSchema.infer

export const RebootBrokerRequestSchema = type({
  BrokerIds: type(ListOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>The list of broker IDs to be rebooted. The reboot-broker operation supports rebooting one broker at a time.</p>\n         ',
    ),
  ),
}).describe('Reboots a node.')

export type RebootBrokerRequestSchema = typeof RebootBrokerRequestSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(MapOfStringSchema).and(
    type('unknown').describe(
      '\n            <p>The key-value pair for the resource tag.</p>\n         ',
    ),
  ),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateBrokerCountRequestSchema = type({
  CurrentVersion: type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
    ),
  ),
  TargetNumberOfBrokerNodes: type(IntegerMin1Max15Schema).and(
    type('unknown').describe(
      '\n            <p>The number of broker nodes that you want the cluster to have after this operation completes successfully.</p>\n         ',
    ),
  ),
})

export type UpdateBrokerCountRequestSchema = typeof UpdateBrokerCountRequestSchema.infer

export const UpdateBrokerTypeRequestSchema = type({
  CurrentVersion: type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The cluster version that you want to change. After this operation completes successfully, the cluster will have a new version.</p>\n         ',
    ),
  ),
  TargetInstanceType: type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The Amazon MSK broker type that you want all of the brokers in this cluster to be.</p>\n         ',
    ),
  ),
})

export type UpdateBrokerTypeRequestSchema = typeof UpdateBrokerTypeRequestSchema.infer

export const UpdateBrokerStorageRequestSchema = type({
  CurrentVersion: type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
    ),
  ),
  TargetBrokerEBSVolumeInfo: type(ListOfBrokerEBSVolumeInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Describes the target volume size and the ID of the broker to apply the update to.</p>\n         ',
    ),
  ),
})

export type UpdateBrokerStorageRequestSchema = typeof UpdateBrokerStorageRequestSchema.infer

export const UpdateClusterConfigurationRequestSchema = type({
  ConfigurationInfo: type(ConfigurationInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Represents the configuration that you want MSK to use for the brokers in a cluster.</p>\n         ',
    ),
  ),
  CurrentVersion: type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The version of the cluster that needs to be updated.</p>\n         ',
    ),
  ),
})

export type UpdateClusterConfigurationRequestSchema =
  typeof UpdateClusterConfigurationRequestSchema.infer

export const UpdateClusterKafkaVersionRequestSchema = type({
  'ConfigurationInfo?': type(ConfigurationInfoSchema).and(
    type('unknown').describe(
      '\n            <p>The custom configuration that should be applied on the new version of cluster.</p>\n            ',
    ),
  ),
  CurrentVersion: type(StringSchema).and(
    type('unknown').describe('\n            <p>Current cluster version.</p>\n            '),
  ),
  TargetKafkaVersion: type(StringSchema).and(
    type('unknown').describe('\n            <p>Target Kafka version.</p>\n            '),
  ),
})

export type UpdateClusterKafkaVersionRequestSchema =
  typeof UpdateClusterKafkaVersionRequestSchema.infer

export const UpdateMonitoringRequestSchema = type({
  CurrentVersion: type(StringSchema).and(
    type('unknown').describe(
      "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
    ),
  ),
  'EnhancedMonitoring?': type(EnhancedMonitoringSchema).and(
    type('unknown').describe(
      '\n            <p>Specifies which Apache Kafka metrics Amazon MSK gathers and sends to Amazon CloudWatch for this cluster.</p>\n         ',
    ),
  ),
  'OpenMonitoring?': type(OpenMonitoringInfoSchema).and(
    type('unknown').describe('\n            <p>The settings for open monitoring.</p>\n         '),
  ),
  'LoggingInfo?': type(LoggingInfoSchema).and('unknown'),
}).describe('Request body for UpdateMonitoring.')

export type UpdateMonitoringRequestSchema = typeof UpdateMonitoringRequestSchema.infer

export const UpdateSecurityRequestSchema = type({
  'ClientAuthentication?': type(ClientAuthenticationSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all client authentication related information.</p>\n         ',
    ),
  ),
  CurrentVersion: type(StringSchema).and(
    type('unknown').describe(
      "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
    ),
  ),
  'EncryptionInfo?': type(EncryptionInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Includes all encryption-related information.</p>\n         ',
    ),
  ),
})

export type UpdateSecurityRequestSchema = typeof UpdateSecurityRequestSchema.infer

export const UpdateStorageRequestSchema = type({
  CurrentVersion: type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
    ),
  ),
  'ProvisionedThroughput?': type(ProvisionedThroughputSchema).and(
    type('unknown').describe(
      '\n            <p>EBS volume provisioned throughput information.</p>\n         ',
    ),
  ),
  'StorageMode?': type(StorageModeSchema).and(
    type('unknown').describe(
      '\n            <p>Controls storage mode for supported storage tiers.</p>\n         ',
    ),
  ),
  'VolumeSizeGB?': type(IntegerSchema).and(
    type('unknown').describe('\n            <p>size of the EBS volume to update.</p>\n         '),
  ),
}).describe(
  '\n            <p>Request object for UpdateStorage api. Its used to update the storage attributes for the cluster.</p>\n         ',
)

export type UpdateStorageRequestSchema = typeof UpdateStorageRequestSchema.infer

export const UpdateConfigurationRequestSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      '\n            <p>The description of the configuration revision.</p>\n         ',
    ),
  ),
  ServerProperties: type(BlobSchema).and(
    type('unknown').describe(
      '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
    ),
  ),
})

export type UpdateConfigurationRequestSchema = typeof UpdateConfigurationRequestSchema.infer

export const UpdateConnectivityRequestSchema = type({
  ConnectivityInfo: type(ConnectivityInfoSchema).and(
    type('unknown').describe(
      '\n            <p>Information about the broker access configuration.</p>\n         ',
    ),
  ),
  CurrentVersion: type(StringSchema).and(
    type('unknown').describe(
      "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
    ),
  ),
}).describe('Request body for UpdateConnectivity.')

export type UpdateConnectivityRequestSchema = typeof UpdateConnectivityRequestSchema.infer
