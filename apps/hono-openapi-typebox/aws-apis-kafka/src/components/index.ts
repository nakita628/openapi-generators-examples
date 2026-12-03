import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const StringSchema = Type.String({ ref: '__string' })

export type String = Static<typeof StringSchema>

export const UnprocessedScramSecretSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>Error code for associate/disassociate failure.</p>\n         ',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>Error message for associate/disassociate failure.</p>\n         ',
        }),
      ]),
    ),
    SecretArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>AWS Secrets Manager secret ARN.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'UnprocessedScramSecret',
    description:
      '\n            <p>Error info for scram secret associate/disassociate failure.</p>\n         ',
  },
)

export type UnprocessedScramSecret = Static<typeof UnprocessedScramSecretSchema>

export const ListOfUnprocessedScramSecretSchema = Type.Array(UnprocessedScramSecretSchema, {
  ref: '__listOfUnprocessedScramSecret',
})

export type ListOfUnprocessedScramSecret = Static<typeof ListOfUnprocessedScramSecretSchema>

export const BatchAssociateScramSecretResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
        }),
      ]),
    ),
    UnprocessedScramSecrets: Type.Optional(
      Type.Intersect([
        ListOfUnprocessedScramSecretSchema,
        Type.Any({
          description:
            '\n            <p>List of errors when associating secrets to cluster.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'BatchAssociateScramSecretResponse' },
)

export type BatchAssociateScramSecretResponse = Static<
  typeof BatchAssociateScramSecretResponseSchema
>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const UnauthorizedExceptionSchema = Type.Any({ ref: 'UnauthorizedException' })

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any({ ref: 'ForbiddenException' })

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const ClusterStateSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
    Type.Literal('HEALING'),
    Type.Literal('MAINTENANCE'),
    Type.Literal('REBOOTING_BROKER'),
    Type.Literal('UPDATING'),
  ],
  {
    ref: 'ClusterState',
    description: '\n            <p>The state of the Apache Kafka cluster.</p>\n         ',
  },
)

export type ClusterState = Static<typeof ClusterStateSchema>

export const CreateClusterResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
        }),
      ]),
    ),
    ClusterName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The name of the MSK cluster.</p>\n         ' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ClusterStateSchema,
        Type.Any({
          description:
            '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'CreateClusterResponse' },
)

export type CreateClusterResponse = Static<typeof CreateClusterResponseSchema>

export const BrokerAZDistributionSchema = Type.Literal('DEFAULT', {
  ref: 'BrokerAZDistribution',
  description:
    "\n            <p>The distribution of broker nodes across Availability Zones. This is an optional parameter. If you don't specify it, Amazon MSK gives it the value DEFAULT. You can also explicitly set this parameter to the value DEFAULT. No other values are currently allowed.</p>\n         <p>Amazon MSK distributes the broker nodes evenly across the Availability Zones that correspond to the subnets you provide when you create the cluster.</p>\n         ",
})

export type BrokerAZDistribution = Static<typeof BrokerAZDistributionSchema>

export const ListOfStringSchema = Type.Array(StringSchema, { ref: '__listOf__string' })

export type ListOfString = Static<typeof ListOfStringSchema>

export const StringMin5Max32Schema = Type.String({
  ref: '__stringMin5Max32',
  minLength: 5,
  maxLength: 32,
})

export type StringMin5Max32 = Static<typeof StringMin5Max32Schema>

export const BooleanSchema = Type.Boolean({ ref: '__boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const IntegerSchema = Type.Integer({ ref: '__integer' })

export type Integer = Static<typeof IntegerSchema>

export const ProvisionedThroughputSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: '\n            <p>Provisioned throughput is enabled or not.</p>\n         ',
        }),
      ]),
    ),
    VolumeThroughput: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '\n            <p>Throughput value of the EBS volumes for the data drive on each kafka broker node in MiB per second.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisionedThroughput',
    description:
      '\n            <p>Contains information about provisioned throughput for EBS storage volumes attached to kafka broker nodes.</p>\n         ',
  },
)

export type ProvisionedThroughput = Static<typeof ProvisionedThroughputSchema>

export const IntegerMin1Max16384Schema = Type.Integer({
  ref: '__integerMin1Max16384',
  minimum: 1,
  maximum: 16384,
})

export type IntegerMin1Max16384 = Static<typeof IntegerMin1Max16384Schema>

export const EBSStorageInfoSchema = Type.Object(
  {
    ProvisionedThroughput: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputSchema,
        Type.Any({
          description:
            '\n            <p>EBS volume provisioned throughput information.</p>\n         ',
        }),
      ]),
    ),
    VolumeSize: Type.Optional(
      Type.Intersect([
        IntegerMin1Max16384Schema,
        Type.Any({
          description:
            '\n            <p>The size in GiB of the EBS volume for the data drive on each broker node.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'EBSStorageInfo',
    description:
      '\n            <p>Contains information about the EBS storage volumes attached to Apache Kafka broker nodes.</p>\n         ',
  },
)

export type EBSStorageInfo = Static<typeof EBSStorageInfoSchema>

export const StorageInfoSchema = Type.Object(
  {
    EbsStorageInfo: Type.Optional(
      Type.Intersect([
        EBSStorageInfoSchema,
        Type.Any({ description: '\n            <p>EBS volume information.</p>\n         ' }),
      ]),
    ),
  },
  {
    ref: 'StorageInfo',
    description:
      '\n            <p>Contains information about storage volumes attached to MSK broker nodes.</p>\n         ',
  },
)

export type StorageInfo = Static<typeof StorageInfoSchema>

export const PublicAccessSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The value DISABLED indicates that public access is turned off. SERVICE_PROVIDED_EIPS indicates that public access is turned on.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'PublicAccess', description: 'Public access control for brokers.' },
)

export type PublicAccess = Static<typeof PublicAccessSchema>

export const VpcConnectivityScramSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '\n            <p>SASL/SCRAM authentication is on or off for VPC connectivity.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcConnectivityScram',
    description:
      '\n            <p>Details for SASL/SCRAM client authentication for VPC connectivity.</p>\n         ',
  },
)

export type VpcConnectivityScram = Static<typeof VpcConnectivityScramSchema>

export const VpcConnectivityIamSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '\n            <p>SASL/IAM authentication is on or off for VPC connectivity.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcConnectivityIam',
    description:
      '\n            <p>Details for IAM access control for VPC connectivity.</p>\n         ',
  },
)

export type VpcConnectivityIam = Static<typeof VpcConnectivityIamSchema>

export const VpcConnectivitySaslSchema = Type.Object(
  {
    Scram: Type.Optional(
      Type.Intersect([
        VpcConnectivityScramSchema,
        Type.Any({
          description:
            '\n            <p>Details for SASL/SCRAM client authentication for VPC connectivity.</p>\n         ',
        }),
      ]),
    ),
    Iam: Type.Optional(
      Type.Intersect([
        VpcConnectivityIamSchema,
        Type.Any({
          description:
            '\n            <p>Details for SASL/IAM client authentication for VPC connectivity.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcConnectivitySasl',
    description:
      '\n            <p>Details for SASL client authentication for VPC connectivity.</p>\n         ',
  },
)

export type VpcConnectivitySasl = Static<typeof VpcConnectivitySaslSchema>

export const VpcConnectivityTlsSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '\n            <p>TLS authentication is on or off for VPC connectivity.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcConnectivityTls',
    description:
      '\n            <p>Details for TLS client authentication for VPC connectivity.</p>\n         ',
  },
)

export type VpcConnectivityTls = Static<typeof VpcConnectivityTlsSchema>

export const VpcConnectivityClientAuthenticationSchema = Type.Object(
  {
    Sasl: Type.Optional(
      Type.Intersect([
        VpcConnectivitySaslSchema,
        Type.Any({
          description:
            '\n            <p>SASL authentication type details for VPC connectivity.</p>\n         ',
        }),
      ]),
    ),
    Tls: Type.Optional(
      Type.Intersect([
        VpcConnectivityTlsSchema,
        Type.Any({
          description:
            '\n            <p>TLS authentication type details for VPC connectivity.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcConnectivityClientAuthentication',
    description:
      '\n            <p>Includes all client authentication information for VPC connectivity.</p>\n         ',
  },
)

export type VpcConnectivityClientAuthentication = Static<
  typeof VpcConnectivityClientAuthenticationSchema
>

export const VpcConnectivitySchema = Type.Object(
  {
    ClientAuthentication: Type.Optional(
      Type.Intersect([
        VpcConnectivityClientAuthenticationSchema,
        Type.Any({
          description:
            '\n            <p>Includes all client authentication information for VPC connectivity.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'VpcConnectivity', description: 'VPC connectivity access control for brokers.' },
)

export type VpcConnectivity = Static<typeof VpcConnectivitySchema>

export const ConnectivityInfoSchema = Type.Object(
  {
    PublicAccess: Type.Optional(
      Type.Intersect([
        PublicAccessSchema,
        Type.Any({
          description: '\n            <p>Public access control for brokers.</p>\n         ',
        }),
      ]),
    ),
    VpcConnectivity: Type.Optional(
      Type.Intersect([
        VpcConnectivitySchema,
        Type.Any({
          description:
            '\n            <p>VPC connectivity access control for brokers.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectivityInfo',
    description:
      '\n            <p>Information about the broker access configuration.</p>\n         ',
  },
)

export type ConnectivityInfo = Static<typeof ConnectivityInfoSchema>

export const ScramSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '\n            <p>SASL/SCRAM authentication is enabled or not.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'Scram',
    description: '\n            <p>Details for SASL/SCRAM client authentication.</p>\n         ',
  },
)

export type Scram = Static<typeof ScramSchema>

export const IamSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '\n            <p>Indicates whether IAM access control is enabled.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'Iam', description: '\n            <p>Details for IAM access control.</p>\n         ' },
)

export type Iam = Static<typeof IamSchema>

export const SaslSchema = Type.Object(
  {
    Scram: Type.Optional(
      Type.Intersect([
        ScramSchema,
        Type.Any({
          description:
            '\n            <p>Details for SASL/SCRAM client authentication.</p>\n         ',
        }),
      ]),
    ),
    Iam: Type.Optional(
      Type.Intersect([
        IamSchema,
        Type.Any({
          description:
            '\n            <p>Indicates whether IAM access control is enabled.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'Sasl',
    description: '\n            <p>Details for client authentication using SASL.</p>\n         ',
  },
)

export type Sasl = Static<typeof SaslSchema>

export const TlsSchema = Type.Object(
  {
    CertificateAuthorityArnList: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: '\n            <p>List of ACM Certificate Authority ARNs.</p>\n         ',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '\n            <p>Specifies whether you want to turn on or turn off TLS authentication.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'Tls',
    description: '\n            <p>Details for client authentication using TLS.</p>\n         ',
  },
)

export type Tls = Static<typeof TlsSchema>

export const UnauthenticatedSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '\n            <p>Specifies whether you want to turn on or turn off unauthenticated traffic to your cluster.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'Unauthenticated' },
)

export type Unauthenticated = Static<typeof UnauthenticatedSchema>

export const LongSchema = Type.Integer({ ref: '__long' })

export type Long = Static<typeof LongSchema>

export const EncryptionAtRestSchema = Type.Object(
  {
    DataVolumeKMSKeyId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "\n            <p>The ARN of the AWS KMS key for encrypting data at rest. If you don't specify a KMS key, MSK creates one for you and uses it.</p>\n         ",
      }),
    ]),
  },
  {
    ref: 'EncryptionAtRest',
    description: '\n            <p>The data-volume encryption details.</p>\n         ',
  },
)

export type EncryptionAtRest = Static<typeof EncryptionAtRestSchema>

export const ClientBrokerSchema = Type.Union(
  [Type.Literal('TLS'), Type.Literal('TLS_PLAINTEXT'), Type.Literal('PLAINTEXT')],
  {
    ref: 'ClientBroker',
    description: '\n            <p>Client-broker encryption in transit setting.</p>\n         ',
  },
)

export type ClientBroker = Static<typeof ClientBrokerSchema>

export const EncryptionInTransitSchema = Type.Object(
  {
    ClientBroker: Type.Optional(
      Type.Intersect([
        ClientBrokerSchema,
        Type.Any({
          description:
            '\n            <p>Indicates the encryption setting for data in transit between clients and brokers. The following are the possible values.</p>\n            <p>\n               TLS means that client-broker communication is enabled with TLS only.</p>\n            <p>\n               TLS_PLAINTEXT means that client-broker communication is enabled for both TLS-encrypted, as well as plaintext data.</p>\n            <p>\n               PLAINTEXT means that client-broker communication is enabled in plaintext only.</p>\n            <p>The default value is TLS_PLAINTEXT.</p>\n         ',
        }),
      ]),
    ),
    InCluster: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '\n            <p>When set to true, it indicates that data communication among the broker nodes of the cluster is encrypted. When set to false, the communication happens in plaintext.</p>\n            <p>The default value is true.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'EncryptionInTransit',
    description: '\n            <p>The settings for encrypting data in transit.</p>\n         ',
  },
)

export type EncryptionInTransit = Static<typeof EncryptionInTransitSchema>

export const JmxExporterInfoSchema = Type.Object(
  {
    EnabledInBroker: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
      }),
    ]),
  },
  {
    ref: 'JmxExporterInfo',
    description:
      '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
  },
)

export type JmxExporterInfo = Static<typeof JmxExporterInfoSchema>

export const NodeExporterInfoSchema = Type.Object(
  {
    EnabledInBroker: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
      }),
    ]),
  },
  {
    ref: 'NodeExporterInfo',
    description:
      '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
  },
)

export type NodeExporterInfo = Static<typeof NodeExporterInfoSchema>

export const PrometheusInfoSchema = Type.Object(
  {
    JmxExporter: Type.Optional(
      Type.Intersect([
        JmxExporterInfoSchema,
        Type.Any({
          description:
            '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
        }),
      ]),
    ),
    NodeExporter: Type.Optional(
      Type.Intersect([
        NodeExporterInfoSchema,
        Type.Any({
          description:
            '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'PrometheusInfo', description: '\n            <p>Prometheus settings.</p>\n         ' },
)

export type PrometheusInfo = Static<typeof PrometheusInfoSchema>

export const CloudWatchLogsSchema = Type.Object(
  {
    Enabled: Type.Intersect([BooleanSchema, Type.Any()]),
    LogGroup: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
  },
  { ref: 'CloudWatchLogs' },
)

export type CloudWatchLogs = Static<typeof CloudWatchLogsSchema>

export const FirehoseSchema = Type.Object(
  {
    DeliveryStream: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
    Enabled: Type.Intersect([BooleanSchema, Type.Any()]),
  },
  { ref: 'Firehose' },
)

export type Firehose = Static<typeof FirehoseSchema>

export const S3Schema = Type.Object(
  {
    Bucket: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
    Enabled: Type.Intersect([BooleanSchema, Type.Any()]),
    Prefix: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
  },
  { ref: 'S3' },
)

export type S3 = Static<typeof S3Schema>

export const BrokerLogsSchema = Type.Object(
  {
    CloudWatchLogs: Type.Optional(Type.Intersect([CloudWatchLogsSchema, Type.Any()])),
    Firehose: Type.Optional(Type.Intersect([FirehoseSchema, Type.Any()])),
    S3: Type.Optional(Type.Intersect([S3Schema, Type.Any()])),
  },
  { ref: 'BrokerLogs' },
)

export type BrokerLogs = Static<typeof BrokerLogsSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ClusterTypeSchema = Type.Union(
  [Type.Literal('PROVISIONED'), Type.Literal('SERVERLESS')],
  { ref: 'ClusterType', description: '\n            <p>The type of cluster.</p>\n         ' },
)

export type ClusterType = Static<typeof ClusterTypeSchema>

export const CreateClusterV2ResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
        }),
      ]),
    ),
    ClusterName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The name of the MSK cluster.</p>\n         ' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ClusterStateSchema,
        Type.Any({
          description:
            '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
        }),
      ]),
    ),
    ClusterType: Type.Optional(
      Type.Intersect([
        ClusterTypeSchema,
        Type.Any({
          description:
            '\n            <p>The type of the cluster. The possible states are PROVISIONED or SERVERLESS.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'CreateClusterV2Response' },
)

export type CreateClusterV2Response = Static<typeof CreateClusterV2ResponseSchema>

export const BrokerNodeGroupInfoSchema = Type.Object(
  {
    BrokerAZDistribution: Type.Optional(
      Type.Intersect([
        BrokerAZDistributionSchema,
        Type.Any({
          description:
            "\n            <p>The distribution of broker nodes across Availability Zones. This is an optional parameter. If you don't specify it, Amazon MSK gives it the value DEFAULT. You can also explicitly set this parameter to the value DEFAULT. No other values are currently allowed.</p>\n         <p>Amazon MSK distributes the broker nodes evenly across the Availability Zones that correspond to the subnets you provide when you create the cluster.</p>\n         ",
        }),
      ]),
    ),
    ClientSubnets: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          "\n            <p>The list of subnets to connect to in the client virtual private cloud (VPC). AWS creates elastic network interfaces inside these subnets. Client applications use elastic network interfaces to produce and consume data. Client subnets can't occupy the Availability Zone with ID use use1-az3.</p>\n         ",
      }),
    ]),
    InstanceType: Type.Intersect([
      StringMin5Max32Schema,
      Type.Any({
        description:
          '\n            <p>The type of Amazon EC2 instances to use for Apache Kafka brokers. The following instance types are allowed: kafka.m5.large, kafka.m5.xlarge, kafka.m5.2xlarge,\nkafka.m5.4xlarge, kafka.m5.12xlarge, and kafka.m5.24xlarge.</p>\n         ',
      }),
    ]),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "\n            <p>The AWS security groups to associate with the elastic network interfaces in order to specify who can connect to and communicate with the Amazon MSK cluster. If you don't specify a security group, Amazon MSK uses the default security group associated with the VPC.</p>\n         ",
        }),
      ]),
    ),
    StorageInfo: Type.Optional(
      Type.Intersect([
        StorageInfoSchema,
        Type.Any({
          description:
            '\n            <p>Contains information about storage volumes attached to MSK broker nodes.</p>\n         ',
        }),
      ]),
    ),
    ConnectivityInfo: Type.Optional(
      Type.Intersect([
        ConnectivityInfoSchema,
        Type.Any({
          description:
            '\n            <p>Information about the broker access configuration.</p>\n         ',
        }),
      ]),
    ),
    ZoneIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '\n            <p>The list of zoneIds for the cluster in the virtual private cloud (VPC).</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'BrokerNodeGroupInfo',
    description:
      '\n            <p>Describes the setup to be used for Apache Kafka broker nodes in the cluster.</p>\n         ',
  },
)

export type BrokerNodeGroupInfo = Static<typeof BrokerNodeGroupInfoSchema>

export const ClientAuthenticationSchema = Type.Object(
  {
    Sasl: Type.Optional(
      Type.Intersect([
        SaslSchema,
        Type.Any({
          description:
            '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
        }),
      ]),
    ),
    Tls: Type.Optional(
      Type.Intersect([
        TlsSchema,
        Type.Any({
          description:
            '\n            <p>Details for ClientAuthentication using TLS.</p>\n         ',
        }),
      ]),
    ),
    Unauthenticated: Type.Optional(
      Type.Intersect([
        UnauthenticatedSchema,
        Type.Any({
          description:
            '\n            <p>Contains information about unauthenticated traffic to the cluster.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'ClientAuthentication',
    description: '\n            <p>Includes all client authentication information.</p>\n         ',
  },
)

export type ClientAuthentication = Static<typeof ClientAuthenticationSchema>

export const ConfigurationInfoSchema = Type.Object(
  {
    Arn: Type.Intersect([
      StringSchema,
      Type.Any({ description: '\n            <p>ARN of the configuration to use.</p>\n         ' }),
    ]),
    Revision: Type.Intersect([
      LongSchema,
      Type.Any({
        description: '\n            <p>The revision of the configuration to use.</p>\n         ',
      }),
    ]),
  },
  {
    ref: 'ConfigurationInfo',
    description:
      '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
  },
)

export type ConfigurationInfo = Static<typeof ConfigurationInfoSchema>

export const EncryptionInfoSchema = Type.Object(
  {
    EncryptionAtRest: Type.Optional(
      Type.Intersect([
        EncryptionAtRestSchema,
        Type.Any({
          description: '\n            <p>The data-volume encryption details.</p>\n         ',
        }),
      ]),
    ),
    EncryptionInTransit: Type.Optional(
      Type.Intersect([
        EncryptionInTransitSchema,
        Type.Any({
          description: '\n            <p>The details for encryption in transit.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'EncryptionInfo',
    description:
      '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
  },
)

export type EncryptionInfo = Static<typeof EncryptionInfoSchema>

export const EnhancedMonitoringSchema = Type.Union(
  [
    Type.Literal('DEFAULT'),
    Type.Literal('PER_BROKER'),
    Type.Literal('PER_TOPIC_PER_BROKER'),
    Type.Literal('PER_TOPIC_PER_PARTITION'),
  ],
  {
    ref: 'EnhancedMonitoring',
    description:
      '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
  },
)

export type EnhancedMonitoring = Static<typeof EnhancedMonitoringSchema>

export const OpenMonitoringInfoSchema = Type.Object(
  {
    Prometheus: Type.Intersect([
      PrometheusInfoSchema,
      Type.Any({ description: '\n            <p>Prometheus settings.</p>\n         ' }),
    ]),
  },
  {
    ref: 'OpenMonitoringInfo',
    description: '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
  },
)

export type OpenMonitoringInfo = Static<typeof OpenMonitoringInfoSchema>

export const StringMin1Max128Schema = Type.String({
  ref: '__stringMin1Max128',
  minLength: 1,
  maxLength: 128,
})

export type StringMin1Max128 = Static<typeof StringMin1Max128Schema>

export const LoggingInfoSchema = Type.Object(
  { BrokerLogs: Type.Intersect([BrokerLogsSchema, Type.Any()]) },
  { ref: 'LoggingInfo' },
)

export type LoggingInfo = Static<typeof LoggingInfoSchema>

export const IntegerMin1Max15Schema = Type.Integer({
  ref: '__integerMin1Max15',
  minimum: 1,
  maximum: 15,
})

export type IntegerMin1Max15 = Static<typeof IntegerMin1Max15Schema>

export const StorageModeSchema = Type.Union([Type.Literal('LOCAL'), Type.Literal('TIERED')], {
  ref: 'StorageMode',
  description: 'Controls storage mode for various supported storage tiers.',
})

export type StorageMode = Static<typeof StorageModeSchema>

export const VpcConfigSchema = Type.Object(
  {
    SubnetIds: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          '\n            <p>The IDs of the subnets associated with the cluster.</p>\n         ',
      }),
    ]),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '\n            <p>The IDs of the security groups associated with the cluster.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcConfig',
    description:
      '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
  },
)

export type VpcConfig = Static<typeof VpcConfigSchema>

export const ListOfVpcConfigSchema = Type.Array(VpcConfigSchema, { ref: '__listOfVpcConfig' })

export type ListOfVpcConfig = Static<typeof ListOfVpcConfigSchema>

export const ServerlessSaslSchema = Type.Object(
  {
    Iam: Type.Optional(
      Type.Intersect([
        IamSchema,
        Type.Any({
          description:
            '\n            <p>Indicates whether IAM access control is enabled.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'ServerlessSasl',
    description: '\n            <p>Details for client authentication using SASL.</p>\n         ',
  },
)

export type ServerlessSasl = Static<typeof ServerlessSaslSchema>

export const ServerlessClientAuthenticationSchema = Type.Object(
  {
    Sasl: Type.Optional(
      Type.Intersect([
        ServerlessSaslSchema,
        Type.Any({
          description:
            '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'ServerlessClientAuthentication',
    description: '\n            <p>Includes all client authentication information.</p>\n         ',
  },
)

export type ServerlessClientAuthentication = Static<typeof ServerlessClientAuthenticationSchema>

export const TimestampIso8601Schema = Type.String({
  ref: '__timestampIso8601',
  format: 'date-time',
})

export type TimestampIso8601 = Static<typeof TimestampIso8601Schema>

export const ConfigurationRevisionSchema = Type.Object(
  {
    CreationTime: Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({
        description:
          '\n            <p>The time when the configuration revision was created.</p>\n         ',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The description of the configuration revision.</p>\n         ',
        }),
      ]),
    ),
    Revision: Type.Intersect([
      LongSchema,
      Type.Any({ description: '\n            <p>The revision number.</p>\n         ' }),
    ]),
  },
  {
    ref: 'ConfigurationRevision',
    description: '\n            <p>Describes a configuration revision.</p>\n         ',
  },
)

export type ConfigurationRevision = Static<typeof ConfigurationRevisionSchema>

export const ConfigurationStateSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('DELETING'), Type.Literal('DELETE_FAILED')],
  {
    ref: 'ConfigurationState',
    description: '\n            <p>The state of a configuration.</p>\n         ',
  },
)

export type ConfigurationState = Static<typeof ConfigurationStateSchema>

export const CreateConfigurationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            '\n            <p>The time when the configuration was created.</p>\n         ',
        }),
      ]),
    ),
    LatestRevision: Type.Optional(
      Type.Intersect([
        ConfigurationRevisionSchema,
        Type.Any({
          description: '\n            <p>Latest revision of the configuration.</p>\n         ',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The name of the configuration.</p>\n         ' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ConfigurationStateSchema,
        Type.Any({
          description:
            '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'CreateConfigurationResponse' },
)

export type CreateConfigurationResponse = Static<typeof CreateConfigurationResponseSchema>

export const VpcConnectionStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('INACTIVE'),
    Type.Literal('DEACTIVATING'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
    Type.Literal('REJECTED'),
    Type.Literal('REJECTING'),
  ],
  {
    ref: 'VpcConnectionState',
    description: '\n            <p>The state of a VPC connection.</p>\n         ',
  },
)

export type VpcConnectionState = Static<typeof VpcConnectionStateSchema>

export const MapOfStringSchema = Type.Record(Type.String(), StringSchema, {
  ref: '__mapOf__string',
})

export type MapOfString = Static<typeof MapOfStringSchema>

export const CreateVpcConnectionResponseSchema = Type.Object(
  {
    VpcConnectionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The VPC connection ARN.</p>\n         ' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        VpcConnectionStateSchema,
        Type.Any({ description: '\n            <p>The State of Vpc Connection.</p>\n         ' }),
      ]),
    ),
    Authentication: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>The authentication type of VPC connection.</p>\n         ',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>The VPC ID of the VPC connection.</p>\n         ',
        }),
      ]),
    ),
    ClientSubnets: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: '\n            <p>The list of client subnets.</p>\n         ' }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: '\n            <p>The list of security groups.</p>\n         ' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description: '\n            <p>The creation time of VPC connection.</p>\n         ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description: '\n            <p>A map of tags for the VPC connection.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'CreateVpcConnectionResponse' },
)

export type CreateVpcConnectionResponse = Static<typeof CreateVpcConnectionResponseSchema>

export const DeleteClusterResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ClusterStateSchema,
        Type.Any({
          description:
            '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'DeleteClusterResponse' },
)

export type DeleteClusterResponse = Static<typeof DeleteClusterResponseSchema>

export const DeleteClusterPolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteClusterPolicyResponse' },
)

export type DeleteClusterPolicyResponse = Static<typeof DeleteClusterPolicyResponseSchema>

export const DeleteConfigurationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies an MSK configuration.</p>\n         ',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ConfigurationStateSchema,
        Type.Any({
          description:
            '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'DeleteConfigurationResponse' },
)

export type DeleteConfigurationResponse = Static<typeof DeleteConfigurationResponseSchema>

export const DeleteVpcConnectionResponseSchema = Type.Object(
  {
    VpcConnectionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies an MSK VPC connection.</p>\n         ',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        VpcConnectionStateSchema,
        Type.Any({
          description: '\n            <p>The state of the VPC connection.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'DeleteVpcConnectionResponse' },
)

export type DeleteVpcConnectionResponse = Static<typeof DeleteVpcConnectionResponseSchema>

export const BrokerSoftwareInfoSchema = Type.Object(
  {
    ConfigurationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "\n            <p>The Amazon Resource Name (ARN) of the configuration used for the cluster. This field isn't visible in this preview release.</p>\n         ",
        }),
      ]),
    ),
    ConfigurationRevision: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "\n            <p>The revision of the configuration to use. This field isn't visible in this preview release.</p>\n         ",
        }),
      ]),
    ),
    KafkaVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The version of Apache Kafka.</p>\n         ' }),
      ]),
    ),
  },
  {
    ref: 'BrokerSoftwareInfo',
    description:
      '\n            <p>Information about the current software installed on the cluster.</p>\n         ',
  },
)

export type BrokerSoftwareInfo = Static<typeof BrokerSoftwareInfoSchema>

export const JmxExporterSchema = Type.Object(
  {
    EnabledInBroker: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
      }),
    ]),
  },
  {
    ref: 'JmxExporter',
    description:
      '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
  },
)

export type JmxExporter = Static<typeof JmxExporterSchema>

export const NodeExporterSchema = Type.Object(
  {
    EnabledInBroker: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
      }),
    ]),
  },
  {
    ref: 'NodeExporter',
    description:
      '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
  },
)

export type NodeExporter = Static<typeof NodeExporterSchema>

export const PrometheusSchema = Type.Object(
  {
    JmxExporter: Type.Optional(
      Type.Intersect([
        JmxExporterSchema,
        Type.Any({
          description:
            '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
        }),
      ]),
    ),
    NodeExporter: Type.Optional(
      Type.Intersect([
        NodeExporterSchema,
        Type.Any({
          description:
            '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'Prometheus', description: '\n            <p>Prometheus settings.</p>\n         ' },
)

export type Prometheus = Static<typeof PrometheusSchema>

export const OpenMonitoringSchema = Type.Object(
  {
    Prometheus: Type.Intersect([
      PrometheusSchema,
      Type.Any({ description: '\n            <p>Prometheus settings.</p>\n         ' }),
    ]),
  },
  {
    ref: 'OpenMonitoring',
    description: '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
  },
)

export type OpenMonitoring = Static<typeof OpenMonitoringSchema>

export const StateInfoSchema = Type.Object(
  {
    Code: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
    Message: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
  },
  { ref: 'StateInfo' },
)

export type StateInfo = Static<typeof StateInfoSchema>

export const ClusterInfoSchema = Type.Object(
  {
    ActiveOperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>Arn of active cluster operation.</p>\n         ',
        }),
      ]),
    ),
    BrokerNodeGroupInfo: Type.Optional(
      Type.Intersect([
        BrokerNodeGroupInfoSchema,
        Type.Any({
          description: '\n            <p>Information about the broker nodes.</p>\n         ',
        }),
      ]),
    ),
    ClientAuthentication: Type.Optional(
      Type.Intersect([
        ClientAuthenticationSchema,
        Type.Any({
          description:
            '\n            <p>Includes all client authentication information.</p>\n         ',
        }),
      ]),
    ),
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies the cluster.</p>\n         ',
        }),
      ]),
    ),
    ClusterName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The name of the cluster.</p>\n         ' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description: '\n            <p>The time when the cluster was created.</p>\n         ',
        }),
      ]),
    ),
    CurrentBrokerSoftwareInfo: Type.Optional(
      Type.Intersect([
        BrokerSoftwareInfoSchema,
        Type.Any({
          description:
            '\n            <p>Information about the version of software currently deployed on the Apache Kafka brokers in the cluster.</p>\n         ',
        }),
      ]),
    ),
    CurrentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>The current version of the MSK cluster.</p>\n         ',
        }),
      ]),
    ),
    EncryptionInfo: Type.Optional(
      Type.Intersect([
        EncryptionInfoSchema,
        Type.Any({
          description:
            '\n            <p>Includes all encryption-related information.</p>\n         ',
        }),
      ]),
    ),
    EnhancedMonitoring: Type.Optional(
      Type.Intersect([
        EnhancedMonitoringSchema,
        Type.Any({
          description:
            '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
        }),
      ]),
    ),
    OpenMonitoring: Type.Optional(
      Type.Intersect([
        OpenMonitoringSchema,
        Type.Any({
          description:
            '\n            <p>Settings for open monitoring using Prometheus.</p>\n         ',
        }),
      ]),
    ),
    LoggingInfo: Type.Optional(Type.Intersect([LoggingInfoSchema, Type.Any()])),
    NumberOfBrokerNodes: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ClusterStateSchema,
        Type.Any({
          description:
            '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
        }),
      ]),
    ),
    StateInfo: Type.Optional(Type.Intersect([StateInfoSchema, Type.Any()])),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: '\n            <p>Tags attached to the cluster.</p>\n         ' }),
      ]),
    ),
    ZookeeperConnectString: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The connection string to use to connect to the Apache ZooKeeper cluster.</p>\n         ',
        }),
      ]),
    ),
    ZookeeperConnectStringTls: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The connection string to use to connect to zookeeper cluster on Tls port.</p>\n         ',
        }),
      ]),
    ),
    StorageMode: Type.Optional(
      Type.Intersect([
        StorageModeSchema,
        Type.Any({
          description:
            '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'ClusterInfo',
    description: '\n            <p>Returns information about a cluster.</p>\n         ',
  },
)

export type ClusterInfo = Static<typeof ClusterInfoSchema>

export const DescribeClusterResponseSchema = Type.Object(
  {
    ClusterInfo: Type.Optional(
      Type.Intersect([
        ClusterInfoSchema,
        Type.Any({ description: '\n            <p>The cluster information.</p>\n         ' }),
      ]),
    ),
  },
  { ref: 'DescribeClusterResponse' },
)

export type DescribeClusterResponse = Static<typeof DescribeClusterResponseSchema>

export const ProvisionedSchema = Type.Object(
  {
    BrokerNodeGroupInfo: Type.Intersect([
      BrokerNodeGroupInfoSchema,
      Type.Any({ description: '\n            <p>Information about the brokers.</p>\n         ' }),
    ]),
    CurrentBrokerSoftwareInfo: Type.Optional(
      Type.Intersect([
        BrokerSoftwareInfoSchema,
        Type.Any({
          description:
            '\n            <p>Information about the Apache Kafka version deployed on the brokers.</p>\n         ',
        }),
      ]),
    ),
    ClientAuthentication: Type.Optional(
      Type.Intersect([
        ClientAuthenticationSchema,
        Type.Any({
          description:
            '\n            <p>Includes all client authentication information.</p>\n         ',
        }),
      ]),
    ),
    EncryptionInfo: Type.Optional(
      Type.Intersect([
        EncryptionInfoSchema,
        Type.Any({
          description:
            '\n            <p>Includes all encryption-related information.</p>\n         ',
        }),
      ]),
    ),
    EnhancedMonitoring: Type.Optional(
      Type.Intersect([
        EnhancedMonitoringSchema,
        Type.Any({
          description:
            '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
        }),
      ]),
    ),
    OpenMonitoring: Type.Optional(
      Type.Intersect([
        OpenMonitoringInfoSchema,
        Type.Any({
          description: '\n            <p>The settings for open monitoring.</p>\n         ',
        }),
      ]),
    ),
    LoggingInfo: Type.Optional(
      Type.Intersect([
        LoggingInfoSchema,
        Type.Any({
          description: '\n            <p>Log delivery information for the cluster.</p>\n         ',
        }),
      ]),
    ),
    NumberOfBrokerNodes: Type.Intersect([
      IntegerMin1Max15Schema,
      Type.Any({
        description: '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
      }),
    ]),
    ZookeeperConnectString: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The connection string to use to connect to the Apache ZooKeeper cluster.</p>\n         ',
        }),
      ]),
    ),
    ZookeeperConnectStringTls: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The connection string to use to connect to the Apache ZooKeeper cluster on a TLS port.</p>\n         ',
        }),
      ]),
    ),
    StorageMode: Type.Optional(
      Type.Intersect([
        StorageModeSchema,
        Type.Any({
          description:
            '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'Provisioned', description: '\n            <p>Provisioned cluster.</p>\n         ' },
)

export type Provisioned = Static<typeof ProvisionedSchema>

export const ServerlessSchema = Type.Object(
  {
    VpcConfigs: Type.Intersect([
      ListOfVpcConfigSchema,
      Type.Any({
        description:
          '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
      }),
    ]),
    ClientAuthentication: Type.Optional(
      Type.Intersect([
        ServerlessClientAuthenticationSchema,
        Type.Any({
          description:
            '\n            <p>Includes all client authentication information.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'Serverless', description: '\n            <p>Serverless cluster.</p>\n         ' },
)

export type Serverless = Static<typeof ServerlessSchema>

export const ClusterSchema = Type.Object(
  {
    ActiveOperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies a cluster operation.</p>\n         ',
        }),
      ]),
    ),
    ClusterType: Type.Optional(
      Type.Intersect([
        ClusterTypeSchema,
        Type.Any({ description: '\n            <p>Cluster Type.</p>\n         ' }),
      ]),
    ),
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies the cluster.</p>\n         ',
        }),
      ]),
    ),
    ClusterName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The name of the cluster.</p>\n         ' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description: '\n            <p>The time when the cluster was created.</p>\n         ',
        }),
      ]),
    ),
    CurrentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>The current version of the MSK cluster.</p>\n         ',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ClusterStateSchema,
        Type.Any({
          description:
            '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
        }),
      ]),
    ),
    StateInfo: Type.Optional(
      Type.Intersect([
        StateInfoSchema,
        Type.Any({
          description: '\n            <p>State Info for the Amazon MSK cluster.</p>\n         ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: '\n            <p>Tags attached to the cluster.</p>\n         ' }),
      ]),
    ),
    Provisioned: Type.Optional(
      Type.Intersect([
        ProvisionedSchema,
        Type.Any({
          description: '\n            <p>Information about the provisioned cluster.</p>\n         ',
        }),
      ]),
    ),
    Serverless: Type.Optional(
      Type.Intersect([
        ServerlessSchema,
        Type.Any({
          description: '\n            <p>Information about the serverless cluster.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'Cluster',
    description: '\n            <p>Returns information about a cluster.</p>\n         ',
  },
)

export type Cluster = Static<typeof ClusterSchema>

export const DescribeClusterV2ResponseSchema = Type.Object(
  {
    ClusterInfo: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({ description: '\n            <p>The cluster information.</p>\n         ' }),
      ]),
    ),
  },
  { ref: 'DescribeClusterV2Response' },
)

export type DescribeClusterV2Response = Static<typeof DescribeClusterV2ResponseSchema>

export const ErrorInfoSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>A number describing the error programmatically.</p>\n         ',
        }),
      ]),
    ),
    ErrorString: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>An optional field to provide more details about the error.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'ErrorInfo',
    description:
      '\n            <p>Returns information about an error state of the cluster.</p>\n         ',
  },
)

export type ErrorInfo = Static<typeof ErrorInfoSchema>

export const ClusterOperationStepInfoSchema = Type.Object(
  {
    StepStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The steps current status.</p>\n         ' }),
      ]),
    ),
  },
  {
    ref: 'ClusterOperationStepInfo',
    description: '\n            <p>State information about the operation step.</p>\n         ',
  },
)

export type ClusterOperationStepInfo = Static<typeof ClusterOperationStepInfoSchema>

export const ClusterOperationStepSchema = Type.Object(
  {
    StepInfo: Type.Optional(
      Type.Intersect([
        ClusterOperationStepInfoSchema,
        Type.Any({
          description: '\n            <p>Information about the step and its status.</p>\n         ',
        }),
      ]),
    ),
    StepName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The name of the step.</p>\n         ' }),
      ]),
    ),
  },
  {
    ref: 'ClusterOperationStep',
    description: '\n            <p>Step taken during a cluster operation.</p>\n         ',
  },
)

export type ClusterOperationStep = Static<typeof ClusterOperationStepSchema>

export const ListOfClusterOperationStepSchema = Type.Array(ClusterOperationStepSchema, {
  ref: '__listOfClusterOperationStep',
})

export type ListOfClusterOperationStep = Static<typeof ListOfClusterOperationStepSchema>

export const BrokerEBSVolumeInfoSchema = Type.Object(
  {
    KafkaBrokerNodeId: Type.Intersect([
      StringSchema,
      Type.Any({ description: '\n            <p>The ID of the broker to update.</p>\n         ' }),
    ]),
    ProvisionedThroughput: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputSchema,
        Type.Any({
          description:
            '\n            <p>EBS volume provisioned throughput information.</p>\n         ',
        }),
      ]),
    ),
    VolumeSizeGB: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: '\n            <p>Size of the EBS volume to update.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'BrokerEBSVolumeInfo',
    description:
      '\n            <p>Specifies the EBS volume upgrade information. The broker identifier must be set to the keyword ALL. This means the changes apply to all the brokers in the cluster.</p>\n         ',
  },
)

export type BrokerEBSVolumeInfo = Static<typeof BrokerEBSVolumeInfoSchema>

export const ListOfBrokerEBSVolumeInfoSchema = Type.Array(BrokerEBSVolumeInfoSchema, {
  ref: '__listOfBrokerEBSVolumeInfo',
})

export type ListOfBrokerEBSVolumeInfo = Static<typeof ListOfBrokerEBSVolumeInfoSchema>

export const MutableClusterInfoSchema = Type.Object(
  {
    BrokerEBSVolumeInfo: Type.Optional(
      Type.Intersect([
        ListOfBrokerEBSVolumeInfoSchema,
        Type.Any({
          description:
            '\n            <p>Specifies the size of the EBS volume and the ID of the associated broker.</p>\n         ',
        }),
      ]),
    ),
    ConfigurationInfo: Type.Optional(
      Type.Intersect([
        ConfigurationInfoSchema,
        Type.Any({
          description:
            '\n            <p>Information about the changes in the configuration of the brokers.</p>\n         ',
        }),
      ]),
    ),
    NumberOfBrokerNodes: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
        }),
      ]),
    ),
    EnhancedMonitoring: Type.Optional(
      Type.Intersect([
        EnhancedMonitoringSchema,
        Type.Any({
          description:
            '\n            <p>Specifies which Apache Kafka metrics Amazon MSK gathers and sends to Amazon CloudWatch for this cluster.</p>\n         ',
        }),
      ]),
    ),
    OpenMonitoring: Type.Optional(
      Type.Intersect([
        OpenMonitoringSchema,
        Type.Any({
          description: '\n            <p>The settings for open monitoring.</p>\n         ',
        }),
      ]),
    ),
    KafkaVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The Apache Kafka version.</p>\n            ' }),
      ]),
    ),
    LoggingInfo: Type.Optional(
      Type.Intersect([
        LoggingInfoSchema,
        Type.Any({
          description:
            '\n            <p>You can configure your MSK cluster to send broker logs to different destination types. This is a container for the configuration details related to broker logs.</p>\n            ',
        }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        StringMin5Max32Schema,
        Type.Any({
          description:
            '\n            <p>Information about the Amazon MSK broker type.</p>\n            ',
        }),
      ]),
    ),
    ClientAuthentication: Type.Optional(
      Type.Intersect([
        ClientAuthenticationSchema,
        Type.Any({
          description:
            '\n            <p>Includes all client authentication information.</p>\n         ',
        }),
      ]),
    ),
    EncryptionInfo: Type.Optional(
      Type.Intersect([
        EncryptionInfoSchema,
        Type.Any({
          description:
            '\n            <p>Includes all encryption-related information.</p>\n         ',
        }),
      ]),
    ),
    ConnectivityInfo: Type.Optional(
      Type.Intersect([
        ConnectivityInfoSchema,
        Type.Any({
          description:
            '\n            <p>Information about the broker access configuration.</p>\n         ',
        }),
      ]),
    ),
    StorageMode: Type.Optional(
      Type.Intersect([
        StorageModeSchema,
        Type.Any({
          description:
            '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'MutableClusterInfo',
    description:
      '\n            <p>Information about cluster attributes that can be updated via update APIs.</p>\n         ',
  },
)

export type MutableClusterInfo = Static<typeof MutableClusterInfoSchema>

export const UserIdentityTypeSchema = Type.Union(
  [Type.Literal('AWSACCOUNT'), Type.Literal('AWSSERVICE')],
  {
    ref: 'UserIdentityType',
    description:
      '\n            <p>The identity type of the requester that calls the API operation.</p>\n         ',
  },
)

export type UserIdentityType = Static<typeof UserIdentityTypeSchema>

export const UserIdentitySchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        UserIdentityTypeSchema,
        Type.Any({
          description:
            '\n            <p>The identity type of the requester that calls the API operation.</p>\n         ',
        }),
      ]),
    ),
    PrincipalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>A unique identifier for the requester that calls the API operation.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'UserIdentity',
    description:
      '\n            <p>Description of the requester that calls the API operation.</p>\n         ',
  },
)

export type UserIdentity = Static<typeof UserIdentitySchema>

export const VpcConnectionInfoSchema = Type.Object(
  {
    VpcConnectionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the VPC connection.</p>\n         ',
        }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>The owner of the VPC Connection.</p>\n         ',
        }),
      ]),
    ),
    UserIdentity: Type.Optional(
      Type.Intersect([
        UserIdentitySchema,
        Type.Any({
          description:
            '\n            <p>Description of the requester that calls the API operation.</p>\n         ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            '\n            <p>The time when Amazon MSK creates the VPC Connnection.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcConnectionInfo',
    description: '\n            <p>Description of the VPC connection.</p>\n         ',
  },
)

export type VpcConnectionInfo = Static<typeof VpcConnectionInfoSchema>

export const ClusterOperationInfoSchema = Type.Object(
  {
    ClientRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The ID of the API request that triggered this operation.</p>\n         ',
        }),
      ]),
    ),
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>ARN of the cluster.</p>\n         ' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description: '\n            <p>The time that the operation was created.</p>\n         ',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description: '\n            <p>The time at which the operation finished.</p>\n         ',
        }),
      ]),
    ),
    ErrorInfo: Type.Optional(
      Type.Intersect([
        ErrorInfoSchema,
        Type.Any({
          description:
            '\n            <p>Describes the error if the operation fails.</p>\n         ',
        }),
      ]),
    ),
    OperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>ARN of the cluster operation.</p>\n         ' }),
      ]),
    ),
    OperationState: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>State of the cluster operation.</p>\n         ',
        }),
      ]),
    ),
    OperationSteps: Type.Optional(
      Type.Intersect([
        ListOfClusterOperationStepSchema,
        Type.Any({
          description: '\n            <p>Steps completed during the operation.</p>\n         ',
        }),
      ]),
    ),
    OperationType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>Type of the cluster operation.</p>\n         ' }),
      ]),
    ),
    SourceClusterInfo: Type.Optional(
      Type.Intersect([
        MutableClusterInfoSchema,
        Type.Any({
          description:
            '\n            <p>Information about cluster attributes before a cluster is updated.</p>\n         ',
        }),
      ]),
    ),
    TargetClusterInfo: Type.Optional(
      Type.Intersect([
        MutableClusterInfoSchema,
        Type.Any({
          description:
            '\n            <p>Information about cluster attributes after a cluster is updated.</p>\n         ',
        }),
      ]),
    ),
    VpcConnectionInfo: Type.Optional(
      Type.Intersect([
        VpcConnectionInfoSchema,
        Type.Any({
          description:
            '\n            <p>Description of the VPC connection for CreateVpcConnection and DeleteVpcConnection operations.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'ClusterOperationInfo',
    description: '\n            <p>Returns information about a cluster operation.</p>\n         ',
  },
)

export type ClusterOperationInfo = Static<typeof ClusterOperationInfoSchema>

export const DescribeClusterOperationResponseSchema = Type.Object(
  {
    ClusterOperationInfo: Type.Optional(
      Type.Intersect([
        ClusterOperationInfoSchema,
        Type.Any({ description: '\n            <p>Cluster operation information</p>\n         ' }),
      ]),
    ),
  },
  { ref: 'DescribeClusterOperationResponse' },
)

export type DescribeClusterOperationResponse = Static<typeof DescribeClusterOperationResponseSchema>

export const ClusterOperationV2ProvisionedSchema = Type.Object(
  {
    OperationSteps: Type.Optional(
      Type.Intersect([
        ListOfClusterOperationStepSchema,
        Type.Any({ description: '\n            <p>Steps completed during the operation.</p>' }),
      ]),
    ),
    SourceClusterInfo: Type.Optional(
      Type.Intersect([
        MutableClusterInfoSchema,
        Type.Any({
          description:
            '\n            <p>Information about cluster attributes before a cluster is updated.</p>',
        }),
      ]),
    ),
    TargetClusterInfo: Type.Optional(
      Type.Intersect([
        MutableClusterInfoSchema,
        Type.Any({
          description:
            '\n            <p>Information about cluster attributes after a cluster is updated.</p>',
        }),
      ]),
    ),
    VpcConnectionInfo: Type.Optional(
      Type.Intersect([
        VpcConnectionInfoSchema,
        Type.Any({
          description:
            '\n            <p>Description of the VPC connection for CreateVpcConnection and DeleteVpcConnection operations.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ClusterOperationV2Provisioned',
    description: '\n            <p>Returns information about a provisioned cluster operation.</p>',
  },
)

export type ClusterOperationV2Provisioned = Static<typeof ClusterOperationV2ProvisionedSchema>

export const VpcConnectionInfoServerlessSchema = Type.Object(
  {
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description: '\n            <p>The time when Amazon MSK creates the VPC Connnection.</p>',
        }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The owner of the VPC Connection.</p>' }),
      ]),
    ),
    UserIdentity: Type.Optional(
      Type.Intersect([
        UserIdentitySchema,
        Type.Any({
          description:
            '\n            <p>Description of the requester that calls the API operation.</p>',
        }),
      ]),
    ),
    VpcConnectionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>The Amazon Resource Name (ARN) of the VPC connection.</p>',
        }),
      ]),
    ),
  },
  { ref: 'VpcConnectionInfoServerless', description: 'Description of the VPC connection.' },
)

export type VpcConnectionInfoServerless = Static<typeof VpcConnectionInfoServerlessSchema>

export const ClusterOperationV2ServerlessSchema = Type.Object(
  {
    VpcConnectionInfo: Type.Optional(
      Type.Intersect([
        VpcConnectionInfoServerlessSchema,
        Type.Any({
          description:
            '\n            <p>Description of the VPC connection for CreateVpcConnection and DeleteVpcConnection operations.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ClusterOperationV2Serverless',
    description: '\n            <p>Returns information about a serverless cluster operation.</p>',
  },
)

export type ClusterOperationV2Serverless = Static<typeof ClusterOperationV2ServerlessSchema>

export const ClusterOperationV2Schema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>ARN of the cluster.</p>' }),
      ]),
    ),
    ClusterType: Type.Optional(
      Type.Intersect([
        ClusterTypeSchema,
        Type.Any({ description: '\n            <p>Type of the backend cluster.</p>' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: '\n            <p>The time at which operation was started.</p>' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: '\n            <p>The time at which the operation finished.</p>' }),
      ]),
    ),
    ErrorInfo: Type.Optional(
      Type.Intersect([
        ErrorInfoSchema,
        Type.Any({
          description:
            '\n            <p>If cluster operation failed from an error, it describes the error.</p>',
        }),
      ]),
    ),
    OperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>ARN of the cluster operation.</p>' }),
      ]),
    ),
    OperationState: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>State of the cluster operation.</p>' }),
      ]),
    ),
    OperationType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>Type of the cluster operation.</p>' }),
      ]),
    ),
    Provisioned: Type.Optional(
      Type.Intersect([
        ClusterOperationV2ProvisionedSchema,
        Type.Any({ description: '\n            <p>Properties of a provisioned cluster.</p>' }),
      ]),
    ),
    Serverless: Type.Optional(
      Type.Intersect([
        ClusterOperationV2ServerlessSchema,
        Type.Any({ description: '\n            <p>Properties of a serverless cluster.</p>' }),
      ]),
    ),
  },
  {
    ref: 'ClusterOperationV2',
    description: '\n            <p>Returns information about a cluster operation.</p>',
  },
)

export type ClusterOperationV2 = Static<typeof ClusterOperationV2Schema>

export const DescribeClusterOperationV2ResponseSchema = Type.Object(
  {
    ClusterOperationInfo: Type.Optional(
      Type.Intersect([
        ClusterOperationV2Schema,
        Type.Any({ description: '\n            <p>Cluster operation information</p>' }),
      ]),
    ),
  },
  { ref: 'DescribeClusterOperationV2Response' },
)

export type DescribeClusterOperationV2Response = Static<
  typeof DescribeClusterOperationV2ResponseSchema
>

export const DescribeConfigurationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            '\n            <p>The time when the configuration was created.</p>\n         ',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>The description of the configuration.</p>\n         ',
        }),
      ]),
    ),
    KafkaVersions: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
        }),
      ]),
    ),
    LatestRevision: Type.Optional(
      Type.Intersect([
        ConfigurationRevisionSchema,
        Type.Any({
          description: '\n            <p>Latest revision of the configuration.</p>\n         ',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The name of the configuration.</p>\n         ' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ConfigurationStateSchema,
        Type.Any({
          description:
            '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConfigurationResponse' },
)

export type DescribeConfigurationResponse = Static<typeof DescribeConfigurationResponseSchema>

export const BlobSchema = Type.String({ ref: '__blob' })

export type Blob = Static<typeof BlobSchema>

export const DescribeConfigurationRevisionResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            '\n            <p>The time when the configuration was created.</p>\n         ',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>The description of the configuration.</p>\n         ',
        }),
      ]),
    ),
    Revision: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: '\n            <p>The revision number.</p>\n         ' }),
      ]),
    ),
    ServerProperties: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({
          description:
            '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConfigurationRevisionResponse' },
)

export type DescribeConfigurationRevisionResponse = Static<
  typeof DescribeConfigurationRevisionResponseSchema
>

export const DescribeVpcConnectionResponseSchema = Type.Object(
  {
    VpcConnectionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies a MSK VPC connection.</p>\n   ',
        }),
      ]),
    ),
    TargetClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies an MSK cluster.</p>\n   ',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        VpcConnectionStateSchema,
        Type.Any({ description: '\n            <p>The state of VPC connection.</p>\n   ' }),
      ]),
    ),
    Authentication: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>The authentication type of VPC connection.</p>\n   ',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The VPC Id for the VPC connection.</p>\n   ' }),
      ]),
    ),
    Subnets: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: '\n            <p>The list of subnets for the VPC connection.</p>\n   ',
        }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '\n            <p>The list of security groups for the VPC connection.</p>\n   ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description: '\n            <p>The creation time of the VPC connection.</p>\n   ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description: '\n            <p>A map of tags for the VPC connection.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeVpcConnectionResponse' },
)

export type DescribeVpcConnectionResponse = Static<typeof DescribeVpcConnectionResponseSchema>

export const BatchDisassociateScramSecretResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
        }),
      ]),
    ),
    UnprocessedScramSecrets: Type.Optional(
      Type.Intersect([
        ListOfUnprocessedScramSecretSchema,
        Type.Any({
          description:
            '\n            <p>List of errors when disassociating secrets to cluster.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'BatchDisassociateScramSecretResponse' },
)

export type BatchDisassociateScramSecretResponse = Static<
  typeof BatchDisassociateScramSecretResponseSchema
>

export const GetBootstrapBrokersResponseSchema = Type.Object(
  {
    BootstrapBrokerString: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>A string containing one or more hostname:port pairs.</p>\n         ',
        }),
      ]),
    ),
    BootstrapBrokerStringTls: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>A string containing one or more DNS names (or IP) and TLS port pairs.</p>\n         ',
        }),
      ]),
    ),
    BootstrapBrokerStringSaslScram: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>A string containing one or more DNS names (or IP) and Sasl Scram port pairs.</p>\n         ',
        }),
      ]),
    ),
    BootstrapBrokerStringSaslIam: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>A string that contains one or more DNS names (or IP addresses) and SASL IAM port pairs.</p>\n         ',
        }),
      ]),
    ),
    BootstrapBrokerStringPublicTls: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>A string containing one or more DNS names (or IP) and TLS port pairs.</p>\n         ',
        }),
      ]),
    ),
    BootstrapBrokerStringPublicSaslScram: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>A string containing one or more DNS names (or IP) and Sasl Scram port pairs.</p>\n         ',
        }),
      ]),
    ),
    BootstrapBrokerStringPublicSaslIam: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>A string that contains one or more DNS names (or IP addresses) and SASL IAM port pairs.</p>\n         ',
        }),
      ]),
    ),
    BootstrapBrokerStringVpcConnectivityTls: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>A string containing one or more DNS names (or IP) and TLS port pairs for VPC connectivity.</p>\n         ',
        }),
      ]),
    ),
    BootstrapBrokerStringVpcConnectivitySaslScram: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>A string containing one or more DNS names (or IP) and SASL/SCRAM port pairs for VPC connectivity.</p>\n         ',
        }),
      ]),
    ),
    BootstrapBrokerStringVpcConnectivitySaslIam: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>A string containing one or more DNS names (or IP) and SASL/IAM port pairs for VPC connectivity.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'GetBootstrapBrokersResponse' },
)

export type GetBootstrapBrokersResponse = Static<typeof GetBootstrapBrokersResponseSchema>

export const CompatibleKafkaVersionSchema = Type.Object(
  {
    SourceVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>An Apache Kafka version.</p>\n            ' }),
      ]),
    ),
    TargetVersions: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: '\n            <p>A list of Apache Kafka versions.</p>\n            ',
        }),
      ]),
    ),
  },
  {
    ref: 'CompatibleKafkaVersion',
    description:
      '\n            <p>Contains source Apache Kafka versions and compatible target Apache Kafka versions.</p>\n        ',
  },
)

export type CompatibleKafkaVersion = Static<typeof CompatibleKafkaVersionSchema>

export const ListOfCompatibleKafkaVersionSchema = Type.Array(CompatibleKafkaVersionSchema, {
  ref: '__listOfCompatibleKafkaVersion',
})

export type ListOfCompatibleKafkaVersion = Static<typeof ListOfCompatibleKafkaVersionSchema>

export const GetCompatibleKafkaVersionsResponseSchema = Type.Object(
  {
    CompatibleKafkaVersions: Type.Optional(
      Type.Intersect([
        ListOfCompatibleKafkaVersionSchema,
        Type.Any({
          description:
            '\n            <p>A list of CompatibleKafkaVersion objects.</p>\n            ',
        }),
      ]),
    ),
  },
  { ref: 'GetCompatibleKafkaVersionsResponse' },
)

export type GetCompatibleKafkaVersionsResponse = Static<
  typeof GetCompatibleKafkaVersionsResponseSchema
>

export const GetClusterPolicyResponseSchema = Type.Object(
  {
    CurrentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>The version of cluster policy.</p>\n            ',
        }),
      ]),
    ),
    Policy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The cluster policy.</p>\n            ' }),
      ]),
    ),
  },
  { ref: 'GetClusterPolicyResponse' },
)

export type GetClusterPolicyResponse = Static<typeof GetClusterPolicyResponseSchema>

export const ListOfClusterOperationInfoSchema = Type.Array(ClusterOperationInfoSchema, {
  ref: '__listOfClusterOperationInfo',
})

export type ListOfClusterOperationInfo = Static<typeof ListOfClusterOperationInfoSchema>

export const ListClusterOperationsResponseSchema = Type.Object(
  {
    ClusterOperationInfoList: Type.Optional(
      Type.Intersect([
        ListOfClusterOperationInfoSchema,
        Type.Any({
          description:
            '\n            <p>An array of cluster operation information objects.</p>\n         ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>If the response of ListClusterOperations is truncated, it returns a NextToken in the response. This Nexttoken should be sent in the subsequent request to ListClusterOperations.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'ListClusterOperationsResponse' },
)

export type ListClusterOperationsResponse = Static<typeof ListClusterOperationsResponseSchema>

export const ClusterOperationV2SummarySchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>ARN of the cluster.</p>' }),
      ]),
    ),
    ClusterType: Type.Optional(
      Type.Intersect([
        ClusterTypeSchema,
        Type.Any({ description: '\n            <p>Type of the backend cluster.</p>' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: '\n            <p>The time at which operation was started.</p>' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: '\n            <p>The time at which the operation finished.</p>' }),
      ]),
    ),
    OperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>ARN of the cluster operation.</p>' }),
      ]),
    ),
    OperationState: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>State of the cluster operation.</p>' }),
      ]),
    ),
    OperationType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>Type of the cluster operation.</p>' }),
      ]),
    ),
  },
  {
    ref: 'ClusterOperationV2Summary',
    description: '\n            <p>Returns information about a cluster operation.</p>',
  },
)

export type ClusterOperationV2Summary = Static<typeof ClusterOperationV2SummarySchema>

export const ListOfClusterOperationV2SummarySchema = Type.Array(ClusterOperationV2SummarySchema, {
  ref: '__listOfClusterOperationV2Summary',
})

export type ListOfClusterOperationV2Summary = Static<typeof ListOfClusterOperationV2SummarySchema>

export const ListClusterOperationsV2ResponseSchema = Type.Object(
  {
    ClusterOperationInfoList: Type.Optional(
      Type.Intersect([
        ListOfClusterOperationV2SummarySchema,
        Type.Any({
          description: '\n            <p>An array of cluster operation information objects.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>If the response of ListClusterOperationsV2 is truncated, it returns a NextToken in the response. This NextToken should be sent in the subsequent request to ListClusterOperationsV2.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListClusterOperationsV2Response' },
)

export type ListClusterOperationsV2Response = Static<typeof ListClusterOperationsV2ResponseSchema>

export const ListOfClusterInfoSchema = Type.Array(ClusterInfoSchema, { ref: '__listOfClusterInfo' })

export type ListOfClusterInfo = Static<typeof ListOfClusterInfoSchema>

export const ListClustersResponseSchema = Type.Object(
  {
    ClusterInfoList: Type.Optional(
      Type.Intersect([
        ListOfClusterInfoSchema,
        Type.Any({
          description:
            '\n            <p>Information on each of the MSK clusters in the response.</p>\n         ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The paginated results marker. When the result of a ListClusters operation is truncated, the call returns NextToken in the response. \n               To get another batch of clusters, provide this token in your next request.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'ListClustersResponse' },
)

export type ListClustersResponse = Static<typeof ListClustersResponseSchema>

export const ListOfClusterSchema = Type.Array(ClusterSchema, { ref: '__listOfCluster' })

export type ListOfCluster = Static<typeof ListOfClusterSchema>

export const ListClustersV2ResponseSchema = Type.Object(
  {
    ClusterInfoList: Type.Optional(
      Type.Intersect([
        ListOfClusterSchema,
        Type.Any({
          description:
            '\n            <p>Information on each of the MSK clusters in the response.</p>\n         ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The paginated results marker. When the result of a ListClusters operation is truncated, the call returns NextToken in the response. \n               To get another batch of clusters, provide this token in your next request.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'ListClustersV2Response' },
)

export type ListClustersV2Response = Static<typeof ListClustersV2ResponseSchema>

export const ListOfConfigurationRevisionSchema = Type.Array(ConfigurationRevisionSchema, {
  ref: '__listOfConfigurationRevision',
})

export type ListOfConfigurationRevision = Static<typeof ListOfConfigurationRevisionSchema>

export const ListConfigurationRevisionsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>Paginated results marker.</p>\n         ' }),
      ]),
    ),
    Revisions: Type.Optional(
      Type.Intersect([
        ListOfConfigurationRevisionSchema,
        Type.Any({
          description: '\n            <p>List of ConfigurationRevision objects.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'ListConfigurationRevisionsResponse' },
)

export type ListConfigurationRevisionsResponse = Static<
  typeof ListConfigurationRevisionsResponseSchema
>

export const ConfigurationSchema = Type.Object(
  {
    Arn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
      }),
    ]),
    CreationTime: Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({
        description: '\n            <p>The time when the configuration was created.</p>\n         ',
      }),
    ]),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({
        description: '\n            <p>The description of the configuration.</p>\n         ',
      }),
    ]),
    KafkaVersions: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          '\n            <p>An array of the versions of Apache Kafka with which you can use this MSK configuration. You can use this configuration for an MSK cluster only if the Apache Kafka version specified for the cluster appears in this array.</p>\n         ',
      }),
    ]),
    LatestRevision: Type.Intersect([
      ConfigurationRevisionSchema,
      Type.Any({
        description: '\n            <p>Latest revision of the configuration.</p>\n         ',
      }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: '\n            <p>The name of the configuration.</p>\n         ' }),
    ]),
    State: Type.Intersect([
      ConfigurationStateSchema,
      Type.Any({
        description:
          '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
      }),
    ]),
  },
  {
    ref: 'Configuration',
    description: '\n            <p>Represents an MSK Configuration.</p>\n         ',
  },
)

export type Configuration = Static<typeof ConfigurationSchema>

export const ListOfConfigurationSchema = Type.Array(ConfigurationSchema, {
  ref: '__listOfConfiguration',
})

export type ListOfConfiguration = Static<typeof ListOfConfigurationSchema>

export const ListConfigurationsResponseSchema = Type.Object(
  {
    Configurations: Type.Optional(
      Type.Intersect([
        ListOfConfigurationSchema,
        Type.Any({
          description: '\n            <p>An array of MSK configurations.</p>\n         ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The paginated results marker. When the result of a ListConfigurations operation is truncated, the call returns NextToken in the response. \n               To get another batch of configurations, provide this token in your next request.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'ListConfigurationsResponse' },
)

export type ListConfigurationsResponse = Static<typeof ListConfigurationsResponseSchema>

export const KafkaVersionStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('DEPRECATED')],
  { ref: 'KafkaVersionStatus' },
)

export type KafkaVersionStatus = Static<typeof KafkaVersionStatusSchema>

export const KafkaVersionSchema = Type.Object(
  {
    Version: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
    Status: Type.Optional(Type.Intersect([KafkaVersionStatusSchema, Type.Any()])),
  },
  { ref: 'KafkaVersion' },
)

export type KafkaVersion = Static<typeof KafkaVersionSchema>

export const ListOfKafkaVersionSchema = Type.Array(KafkaVersionSchema, {
  ref: '__listOfKafkaVersion',
})

export type ListOfKafkaVersion = Static<typeof ListOfKafkaVersionSchema>

export const ListKafkaVersionsResponseSchema = Type.Object(
  {
    KafkaVersions: Type.Optional(Type.Intersect([ListOfKafkaVersionSchema, Type.Any()])),
    NextToken: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
  },
  { ref: 'ListKafkaVersionsResponse' },
)

export type ListKafkaVersionsResponse = Static<typeof ListKafkaVersionsResponseSchema>

export const DoubleSchema = Type.Number({ ref: '__double' })

export type Double = Static<typeof DoubleSchema>

export const BrokerNodeInfoSchema = Type.Object(
  {
    AttachedENIId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The attached elastic network interface of the broker.</p>\n         ',
        }),
      ]),
    ),
    BrokerId: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: '\n            <p>The ID of the broker.</p>\n         ' }),
      ]),
    ),
    ClientSubnet: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The client subnet to which this broker node belongs.</p>\n         ',
        }),
      ]),
    ),
    ClientVpcIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The virtual private cloud (VPC) of the client.</p>\n         ',
        }),
      ]),
    ),
    CurrentBrokerSoftwareInfo: Type.Optional(
      Type.Intersect([
        BrokerSoftwareInfoSchema,
        Type.Any({
          description:
            '\n            <p>Information about the version of software currently deployed on the Apache Kafka brokers in the cluster.</p>\n         ',
        }),
      ]),
    ),
    Endpoints: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: '\n            <p>Endpoints for accessing the broker.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'BrokerNodeInfo', description: '\n            <p>BrokerNodeInfo</p>\n         ' },
)

export type BrokerNodeInfo = Static<typeof BrokerNodeInfoSchema>

export const NodeTypeSchema = Type.Literal('BROKER', {
  ref: 'NodeType',
  description: '\n            <p>The broker or Zookeeper node.</p>\n         ',
})

export type NodeType = Static<typeof NodeTypeSchema>

export const ZookeeperNodeInfoSchema = Type.Object(
  {
    AttachedENIId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The attached elastic network interface of the broker.</p>\n         ',
        }),
      ]),
    ),
    ClientVpcIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The virtual private cloud (VPC) IP address of the client.</p>\n         ',
        }),
      ]),
    ),
    Endpoints: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: '\n            <p>Endpoints for accessing the ZooKeeper.</p>\n         ',
        }),
      ]),
    ),
    ZookeeperId: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: '\n            <p>The role-specific ID for Zookeeper.</p>\n         ',
        }),
      ]),
    ),
    ZookeeperVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The version of Zookeeper.</p>\n         ' }),
      ]),
    ),
  },
  {
    ref: 'ZookeeperNodeInfo',
    description: '\n            <p>Zookeeper node information.</p>\n         ',
  },
)

export type ZookeeperNodeInfo = Static<typeof ZookeeperNodeInfoSchema>

export const NodeInfoSchema = Type.Object(
  {
    AddedToClusterTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The start time.</p>\n         ' }),
      ]),
    ),
    BrokerNodeInfo: Type.Optional(
      Type.Intersect([
        BrokerNodeInfoSchema,
        Type.Any({ description: '\n            <p>The broker node info.</p>\n         ' }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The instance type.</p>\n         ' }),
      ]),
    ),
    NodeARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the node.</p>\n         ',
        }),
      ]),
    ),
    NodeType: Type.Optional(
      Type.Intersect([
        NodeTypeSchema,
        Type.Any({ description: '\n            <p>The node type.</p>\n         ' }),
      ]),
    ),
    ZookeeperNodeInfo: Type.Optional(
      Type.Intersect([
        ZookeeperNodeInfoSchema,
        Type.Any({ description: '\n            <p>The ZookeeperNodeInfo.</p>\n         ' }),
      ]),
    ),
  },
  { ref: 'NodeInfo', description: '\n            <p>The node information object.</p>\n         ' },
)

export type NodeInfo = Static<typeof NodeInfoSchema>

export const ListOfNodeInfoSchema = Type.Array(NodeInfoSchema, { ref: '__listOfNodeInfo' })

export type ListOfNodeInfo = Static<typeof ListOfNodeInfoSchema>

export const ListNodesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The paginated results marker. When the result of a ListNodes operation is truncated, the call returns NextToken in the response. \n               To get another batch of nodes, provide this token in your next request.</p>\n         ',
        }),
      ]),
    ),
    NodeInfoList: Type.Optional(
      Type.Intersect([
        ListOfNodeInfoSchema,
        Type.Any({
          description: '\n            <p>List containing a NodeInfo object.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'ListNodesResponse' },
)

export type ListNodesResponse = Static<typeof ListNodesResponseSchema>

export const ListScramSecretsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>Paginated results marker.</p>\n         ' }),
      ]),
    ),
    SecretArnList: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '\n            <p>The list of scram secrets associated with the cluster.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'ListScramSecretsResponse' },
)

export type ListScramSecretsResponse = Static<typeof ListScramSecretsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description: '\n            <p>The key-value pair for the resource tag.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ClientVpcConnectionSchema = Type.Object(
  {
    Authentication: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>Information about the auth scheme of Vpc Connection.</p>\n         ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description: '\n            <p>Creation time of the Vpc Connection.</p>\n         ',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        VpcConnectionStateSchema,
        Type.Any({ description: '\n            <p>State of the Vpc Connection.</p>\n         ' }),
      ]),
    ),
    VpcConnectionArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: '\n            <p>The ARN that identifies the Vpc Connection.</p>\n         ',
      }),
    ]),
    Owner: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>The Owner of the Vpc Connection.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'ClientVpcConnection',
    description: '\n            <p>The client VPC connection object.</p>\n         ',
  },
)

export type ClientVpcConnection = Static<typeof ClientVpcConnectionSchema>

export const ListOfClientVpcConnectionSchema = Type.Array(ClientVpcConnectionSchema, {
  ref: '__listOfClientVpcConnection',
})

export type ListOfClientVpcConnection = Static<typeof ListOfClientVpcConnectionSchema>

export const ListClientVpcConnectionsResponseSchema = Type.Object(
  {
    ClientVpcConnections: Type.Optional(
      Type.Intersect([
        ListOfClientVpcConnectionSchema,
        Type.Any({
          description: '\n            <p>List of client VPC connections.</p>\n         ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The paginated results marker. When the result of a ListClientVpcConnections operation is truncated, the call returns NextToken in the response. \n               To get another batch of configurations, provide this token in your next request.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'ListClientVpcConnectionsResponse' },
)

export type ListClientVpcConnectionsResponse = Static<typeof ListClientVpcConnectionsResponseSchema>

export const VpcConnectionSchema = Type.Object(
  {
    VpcConnectionArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: '\n            <p>The ARN that identifies the Vpc Connection.</p>\n         ',
      }),
    ]),
    TargetClusterArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '\n            <p>The ARN that identifies the Cluster which the Vpc Connection belongs to.</p>\n         ',
      }),
    ]),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description: '\n            <p>Creation time of the Vpc Connection.</p>\n         ',
        }),
      ]),
    ),
    Authentication: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>Information about the auth scheme of Vpc Connection.</p>\n         ',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The vpcId that belongs to the Vpc Connection.</p>\n         ',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        VpcConnectionStateSchema,
        Type.Any({ description: '\n            <p>State of the Vpc Connection.</p>\n         ' }),
      ]),
    ),
  },
  {
    ref: 'VpcConnection',
    description: '\n            <p>The VPC connection object.</p>\n         ',
  },
)

export type VpcConnection = Static<typeof VpcConnectionSchema>

export const ListOfVpcConnectionSchema = Type.Array(VpcConnectionSchema, {
  ref: '__listOfVpcConnection',
})

export type ListOfVpcConnection = Static<typeof ListOfVpcConnectionSchema>

export const ListVpcConnectionsResponseSchema = Type.Object(
  {
    VpcConnections: Type.Optional(
      Type.Intersect([
        ListOfVpcConnectionSchema,
        Type.Any({ description: '\n            <p>List of VPC connections.</p>\n         ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The paginated results marker. When the result of a ListClientVpcConnections operation is truncated, the call returns NextToken in the response. \n               To get another batch of configurations, provide this token in your next request.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'ListVpcConnectionsResponse' },
)

export type ListVpcConnectionsResponse = Static<typeof ListVpcConnectionsResponseSchema>

export const RejectClientVpcConnectionResponseSchema = Type.Object(
  {},
  { ref: 'RejectClientVpcConnectionResponse' },
)

export type RejectClientVpcConnectionResponse = Static<
  typeof RejectClientVpcConnectionResponseSchema
>

export const PutClusterPolicyResponseSchema = Type.Object(
  {
    CurrentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The policy version.</p>\n         ' }),
      ]),
    ),
  },
  { ref: 'PutClusterPolicyResponse' },
)

export type PutClusterPolicyResponse = Static<typeof PutClusterPolicyResponseSchema>

export const RebootBrokerResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
        }),
      ]),
    ),
    ClusterOperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'RebootBrokerResponse' },
)

export type RebootBrokerResponse = Static<typeof RebootBrokerResponseSchema>

export const UpdateBrokerCountResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
        }),
      ]),
    ),
    ClusterOperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBrokerCountResponse' },
)

export type UpdateBrokerCountResponse = Static<typeof UpdateBrokerCountResponseSchema>

export const UpdateBrokerTypeResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
        }),
      ]),
    ),
    ClusterOperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBrokerTypeResponse' },
)

export type UpdateBrokerTypeResponse = Static<typeof UpdateBrokerTypeResponseSchema>

export const UpdateBrokerStorageResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
        }),
      ]),
    ),
    ClusterOperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBrokerStorageResponse' },
)

export type UpdateBrokerStorageResponse = Static<typeof UpdateBrokerStorageResponseSchema>

export const UpdateConfigurationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
        }),
      ]),
    ),
    LatestRevision: Type.Optional(
      Type.Intersect([
        ConfigurationRevisionSchema,
        Type.Any({
          description: '\n            <p>Latest revision of the configuration.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateConfigurationResponse' },
)

export type UpdateConfigurationResponse = Static<typeof UpdateConfigurationResponseSchema>

export const UpdateConnectivityResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
        }),
      ]),
    ),
    ClusterOperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateConnectivityResponse' },
)

export type UpdateConnectivityResponse = Static<typeof UpdateConnectivityResponseSchema>

export const UpdateClusterConfigurationResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
        }),
      ]),
    ),
    ClusterOperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateClusterConfigurationResponse' },
)

export type UpdateClusterConfigurationResponse = Static<
  typeof UpdateClusterConfigurationResponseSchema
>

export const UpdateClusterKafkaVersionResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n            ',
        }),
      ]),
    ),
    ClusterOperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n            ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateClusterKafkaVersionResponse' },
)

export type UpdateClusterKafkaVersionResponse = Static<
  typeof UpdateClusterKafkaVersionResponseSchema
>

export const UpdateMonitoringResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
        }),
      ]),
    ),
    ClusterOperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMonitoringResponse' },
)

export type UpdateMonitoringResponse = Static<typeof UpdateMonitoringResponseSchema>

export const UpdateSecurityResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
        }),
      ]),
    ),
    ClusterOperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSecurityResponse' },
)

export type UpdateSecurityResponse = Static<typeof UpdateSecurityResponseSchema>

export const UpdateStorageResponseSchema = Type.Object(
  {
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
        }),
      ]),
    ),
    ClusterOperationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateStorageResponse' },
)

export type UpdateStorageResponse = Static<typeof UpdateStorageResponseSchema>

export const BatchAssociateScramSecretRequestSchema = Type.Object(
  {
    SecretArnList: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description: '\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         ',
      }),
    ]),
  },
  {
    ref: 'BatchAssociateScramSecretRequest',
    description: '\n            <p>Associates sasl scram secrets to cluster.</p>\n         ',
  },
)

export type BatchAssociateScramSecretRequest = Static<typeof BatchAssociateScramSecretRequestSchema>

export const ProvisionedRequestSchema = Type.Object(
  {
    BrokerNodeGroupInfo: Type.Intersect([
      BrokerNodeGroupInfoSchema,
      Type.Any({ description: '\n            <p>Information about the brokers.</p>\n         ' }),
    ]),
    ClientAuthentication: Type.Optional(
      Type.Intersect([
        ClientAuthenticationSchema,
        Type.Any({
          description:
            '\n            <p>Includes all client authentication information.</p>\n         ',
        }),
      ]),
    ),
    ConfigurationInfo: Type.Optional(
      Type.Intersect([
        ConfigurationInfoSchema,
        Type.Any({
          description:
            '\n            <p>Represents the configuration that you want Amazon MSK to use for the brokers in a cluster.</p>\n         ',
        }),
      ]),
    ),
    EncryptionInfo: Type.Optional(
      Type.Intersect([
        EncryptionInfoSchema,
        Type.Any({
          description:
            '\n            <p>Includes all encryption-related information.</p>\n         ',
        }),
      ]),
    ),
    EnhancedMonitoring: Type.Optional(
      Type.Intersect([
        EnhancedMonitoringSchema,
        Type.Any({
          description:
            '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
        }),
      ]),
    ),
    OpenMonitoring: Type.Optional(
      Type.Intersect([
        OpenMonitoringInfoSchema,
        Type.Any({
          description: '\n            <p>The settings for open monitoring.</p>\n         ',
        }),
      ]),
    ),
    KafkaVersion: Type.Intersect([
      StringMin1Max128Schema,
      Type.Any({
        description:
          '\n            <p>The Apache Kafka version that you want for the cluster.</p>\n         ',
      }),
    ]),
    LoggingInfo: Type.Optional(
      Type.Intersect([
        LoggingInfoSchema,
        Type.Any({
          description: '\n            <p>Log delivery information for the cluster.</p>\n         ',
        }),
      ]),
    ),
    NumberOfBrokerNodes: Type.Intersect([
      IntegerMin1Max15Schema,
      Type.Any({
        description: '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
      }),
    ]),
    StorageMode: Type.Optional(
      Type.Intersect([
        StorageModeSchema,
        Type.Any({
          description:
            '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisionedRequest',
    description: '\n            <p>Provisioned cluster request.</p>\n         ',
  },
)

export type ProvisionedRequest = Static<typeof ProvisionedRequestSchema>

export const ServerlessRequestSchema = Type.Object(
  {
    VpcConfigs: Type.Intersect([
      ListOfVpcConfigSchema,
      Type.Any({
        description:
          '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
      }),
    ]),
    ClientAuthentication: Type.Optional(
      Type.Intersect([
        ServerlessClientAuthenticationSchema,
        Type.Any({
          description:
            '\n            <p>Includes all client authentication information.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'ServerlessRequest',
    description: '\n            <p>Serverless cluster request.</p>\n         ',
  },
)

export type ServerlessRequest = Static<typeof ServerlessRequestSchema>

export const StringMin1Max64Schema = Type.String({
  ref: '__stringMin1Max64',
  minLength: 1,
  maxLength: 64,
})

export type StringMin1Max64 = Static<typeof StringMin1Max64Schema>

export const CreateClusterV2RequestSchema = Type.Object(
  {
    ClusterName: Type.Intersect([
      StringMin1Max64Schema,
      Type.Any({ description: '\n            <p>The name of the cluster.</p>\n         ' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            '\n            <p>A map of tags that you want the cluster to have.</p>\n         ',
        }),
      ]),
    ),
    Provisioned: Type.Optional(
      Type.Intersect([
        ProvisionedRequestSchema,
        Type.Any({
          description: '\n            <p>Information about the provisioned cluster.</p>\n         ',
        }),
      ]),
    ),
    Serverless: Type.Optional(
      Type.Intersect([
        ServerlessRequestSchema,
        Type.Any({
          description: '\n            <p>Information about the serverless cluster.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'CreateClusterV2Request' },
)

export type CreateClusterV2Request = Static<typeof CreateClusterV2RequestSchema>

export const CreateClusterRequestSchema = Type.Object(
  {
    BrokerNodeGroupInfo: Type.Intersect([
      BrokerNodeGroupInfoSchema,
      Type.Any({
        description:
          '\n            <p>Information about the broker nodes in the cluster.</p>\n         ',
      }),
    ]),
    ClientAuthentication: Type.Optional(
      Type.Intersect([
        ClientAuthenticationSchema,
        Type.Any({
          description:
            '\n            <p>Includes all client authentication related information.</p>\n         ',
        }),
      ]),
    ),
    ClusterName: Type.Intersect([
      StringMin1Max64Schema,
      Type.Any({ description: '\n            <p>The name of the cluster.</p>\n         ' }),
    ]),
    ConfigurationInfo: Type.Optional(
      Type.Intersect([
        ConfigurationInfoSchema,
        Type.Any({
          description:
            '\n            <p>Represents the configuration that you want MSK to use for the brokers in a cluster.</p>\n         ',
        }),
      ]),
    ),
    EncryptionInfo: Type.Optional(
      Type.Intersect([
        EncryptionInfoSchema,
        Type.Any({
          description:
            '\n            <p>Includes all encryption-related information.</p>\n         ',
        }),
      ]),
    ),
    EnhancedMonitoring: Type.Optional(
      Type.Intersect([
        EnhancedMonitoringSchema,
        Type.Any({
          description:
            '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
        }),
      ]),
    ),
    OpenMonitoring: Type.Optional(
      Type.Intersect([
        OpenMonitoringInfoSchema,
        Type.Any({
          description: '\n            <p>The settings for open monitoring.</p>\n         ',
        }),
      ]),
    ),
    KafkaVersion: Type.Intersect([
      StringMin1Max128Schema,
      Type.Any({ description: '\n            <p>The version of Apache Kafka.</p>\n         ' }),
    ]),
    LoggingInfo: Type.Optional(Type.Intersect([LoggingInfoSchema, Type.Any()])),
    NumberOfBrokerNodes: Type.Intersect([
      IntegerMin1Max15Schema,
      Type.Any({
        description: '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description: '\n            <p>Create tags when creating the cluster.</p>\n         ',
        }),
      ]),
    ),
    StorageMode: Type.Optional(
      Type.Intersect([
        StorageModeSchema,
        Type.Any({
          description:
            '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'CreateClusterRequest' },
)

export type CreateClusterRequest = Static<typeof CreateClusterRequestSchema>

export const CreateConfigurationRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '\n            <p>The description of the configuration.</p>\n         ',
        }),
      ]),
    ),
    KafkaVersions: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: '\n            <p>The name of the configuration.</p>\n         ' }),
    ]),
    ServerProperties: Type.Intersect([
      BlobSchema,
      Type.Any({
        description:
          '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
      }),
    ]),
  },
  { ref: 'CreateConfigurationRequest' },
)

export type CreateConfigurationRequest = Static<typeof CreateConfigurationRequestSchema>

export const CreateVpcConnectionRequestSchema = Type.Object(
  {
    TargetClusterArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '\n            <p>The cluster Amazon Resource Name (ARN) for the VPC connection.</p>\n         ',
      }),
    ]),
    Authentication: Type.Intersect([
      StringSchema,
      Type.Any({
        description: '\n            <p>The authentication type of VPC connection.</p>\n         ',
      }),
    ]),
    VpcId: Type.Intersect([
      StringSchema,
      Type.Any({ description: '\n            <p>The VPC ID of VPC connection.</p>\n         ' }),
    ]),
    ClientSubnets: Type.Intersect([
      ListOfStringSchema,
      Type.Any({ description: '\n            <p>The list of client subnets.</p>\n         ' }),
    ]),
    SecurityGroups: Type.Intersect([
      ListOfStringSchema,
      Type.Any({ description: '\n            <p>The list of security groups.</p>\n         ' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description: '\n            <p>A map of tags for the VPC connection.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'CreateVpcConnectionRequest' },
)

export type CreateVpcConnectionRequest = Static<typeof CreateVpcConnectionRequestSchema>

export const DeleteClusterRequestSchema = Type.Object({}, { ref: 'DeleteClusterRequest' })

export type DeleteClusterRequest = Static<typeof DeleteClusterRequestSchema>

export const DeleteClusterPolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteClusterPolicyRequest' },
)

export type DeleteClusterPolicyRequest = Static<typeof DeleteClusterPolicyRequestSchema>

export const DeleteConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteConfigurationRequest' },
)

export type DeleteConfigurationRequest = Static<typeof DeleteConfigurationRequestSchema>

export const DeleteVpcConnectionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteVpcConnectionRequest' },
)

export type DeleteVpcConnectionRequest = Static<typeof DeleteVpcConnectionRequestSchema>

export const DescribeClusterOperationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeClusterOperationRequest' },
)

export type DescribeClusterOperationRequest = Static<typeof DescribeClusterOperationRequestSchema>

export const DescribeClusterOperationV2RequestSchema = Type.Object(
  {},
  { ref: 'DescribeClusterOperationV2Request' },
)

export type DescribeClusterOperationV2Request = Static<
  typeof DescribeClusterOperationV2RequestSchema
>

export const DescribeClusterRequestSchema = Type.Object({}, { ref: 'DescribeClusterRequest' })

export type DescribeClusterRequest = Static<typeof DescribeClusterRequestSchema>

export const DescribeClusterV2RequestSchema = Type.Object({}, { ref: 'DescribeClusterV2Request' })

export type DescribeClusterV2Request = Static<typeof DescribeClusterV2RequestSchema>

export const DescribeConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeConfigurationRequest' },
)

export type DescribeConfigurationRequest = Static<typeof DescribeConfigurationRequestSchema>

export const DescribeConfigurationRevisionRequestSchema = Type.Object(
  {},
  { ref: 'DescribeConfigurationRevisionRequest' },
)

export type DescribeConfigurationRevisionRequest = Static<
  typeof DescribeConfigurationRevisionRequestSchema
>

export const DescribeVpcConnectionRequestSchema = Type.Object(
  {},
  { ref: 'DescribeVpcConnectionRequest' },
)

export type DescribeVpcConnectionRequest = Static<typeof DescribeVpcConnectionRequestSchema>

export const BatchDisassociateScramSecretRequestSchema = Type.Object(
  {
    SecretArnList: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description: '\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         ',
      }),
    ]),
  },
  {
    ref: 'BatchDisassociateScramSecretRequest',
    description: '\n            <p>Disassociates sasl scram secrets to cluster.</p>\n         ',
  },
)

export type BatchDisassociateScramSecretRequest = Static<
  typeof BatchDisassociateScramSecretRequestSchema
>

export const GetBootstrapBrokersRequestSchema = Type.Object(
  {},
  { ref: 'GetBootstrapBrokersRequest' },
)

export type GetBootstrapBrokersRequest = Static<typeof GetBootstrapBrokersRequestSchema>

export const GetCompatibleKafkaVersionsRequestSchema = Type.Object(
  {},
  { ref: 'GetCompatibleKafkaVersionsRequest' },
)

export type GetCompatibleKafkaVersionsRequest = Static<
  typeof GetCompatibleKafkaVersionsRequestSchema
>

export const GetClusterPolicyRequestSchema = Type.Object({}, { ref: 'GetClusterPolicyRequest' })

export type GetClusterPolicyRequest = Static<typeof GetClusterPolicyRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListClusterOperationsRequestSchema = Type.Object(
  {},
  { ref: 'ListClusterOperationsRequest' },
)

export type ListClusterOperationsRequest = Static<typeof ListClusterOperationsRequestSchema>

export const ListClusterOperationsV2RequestSchema = Type.Object(
  {},
  { ref: 'ListClusterOperationsV2Request' },
)

export type ListClusterOperationsV2Request = Static<typeof ListClusterOperationsV2RequestSchema>

export const ListClustersRequestSchema = Type.Object({}, { ref: 'ListClustersRequest' })

export type ListClustersRequest = Static<typeof ListClustersRequestSchema>

export const ListClustersV2RequestSchema = Type.Object({}, { ref: 'ListClustersV2Request' })

export type ListClustersV2Request = Static<typeof ListClustersV2RequestSchema>

export const ListConfigurationRevisionsRequestSchema = Type.Object(
  {},
  { ref: 'ListConfigurationRevisionsRequest' },
)

export type ListConfigurationRevisionsRequest = Static<
  typeof ListConfigurationRevisionsRequestSchema
>

export const ListConfigurationsRequestSchema = Type.Object({}, { ref: 'ListConfigurationsRequest' })

export type ListConfigurationsRequest = Static<typeof ListConfigurationsRequestSchema>

export const ListKafkaVersionsRequestSchema = Type.Object({}, { ref: 'ListKafkaVersionsRequest' })

export type ListKafkaVersionsRequest = Static<typeof ListKafkaVersionsRequestSchema>

export const ListNodesRequestSchema = Type.Object({}, { ref: 'ListNodesRequest' })

export type ListNodesRequest = Static<typeof ListNodesRequestSchema>

export const ListScramSecretsRequestSchema = Type.Object({}, { ref: 'ListScramSecretsRequest' })

export type ListScramSecretsRequest = Static<typeof ListScramSecretsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListClientVpcConnectionsRequestSchema = Type.Object(
  {},
  { ref: 'ListClientVpcConnectionsRequest' },
)

export type ListClientVpcConnectionsRequest = Static<typeof ListClientVpcConnectionsRequestSchema>

export const ListVpcConnectionsRequestSchema = Type.Object({}, { ref: 'ListVpcConnectionsRequest' })

export type ListVpcConnectionsRequest = Static<typeof ListVpcConnectionsRequestSchema>

export const RejectClientVpcConnectionRequestSchema = Type.Object(
  {
    VpcConnectionArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: '\n            <p>The VPC connection ARN.</p>\n         ' }),
    ]),
  },
  { ref: 'RejectClientVpcConnectionRequest' },
)

export type RejectClientVpcConnectionRequest = Static<typeof RejectClientVpcConnectionRequestSchema>

export const PutClusterPolicyRequestSchema = Type.Object(
  {
    CurrentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '\n            <p>The policy version.</p>\n         ' }),
      ]),
    ),
    Policy: Type.Intersect([
      StringSchema,
      Type.Any({ description: '\n            <p>The policy.</p>\n         ' }),
    ]),
  },
  { ref: 'PutClusterPolicyRequest' },
)

export type PutClusterPolicyRequest = Static<typeof PutClusterPolicyRequestSchema>

export const RebootBrokerRequestSchema = Type.Object(
  {
    BrokerIds: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          '\n            <p>The list of broker IDs to be rebooted. The reboot-broker operation supports rebooting one broker at a time.</p>\n         ',
      }),
    ]),
  },
  { ref: 'RebootBrokerRequest', description: 'Reboots a node.' },
)

export type RebootBrokerRequest = Static<typeof RebootBrokerRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      MapOfStringSchema,
      Type.Any({
        description: '\n            <p>The key-value pair for the resource tag.</p>\n         ',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateBrokerCountRequestSchema = Type.Object(
  {
    CurrentVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
      }),
    ]),
    TargetNumberOfBrokerNodes: Type.Intersect([
      IntegerMin1Max15Schema,
      Type.Any({
        description:
          '\n            <p>The number of broker nodes that you want the cluster to have after this operation completes successfully.</p>\n         ',
      }),
    ]),
  },
  { ref: 'UpdateBrokerCountRequest' },
)

export type UpdateBrokerCountRequest = Static<typeof UpdateBrokerCountRequestSchema>

export const UpdateBrokerTypeRequestSchema = Type.Object(
  {
    CurrentVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '\n            <p>The cluster version that you want to change. After this operation completes successfully, the cluster will have a new version.</p>\n         ',
      }),
    ]),
    TargetInstanceType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '\n            <p>The Amazon MSK broker type that you want all of the brokers in this cluster to be.</p>\n         ',
      }),
    ]),
  },
  { ref: 'UpdateBrokerTypeRequest' },
)

export type UpdateBrokerTypeRequest = Static<typeof UpdateBrokerTypeRequestSchema>

export const UpdateBrokerStorageRequestSchema = Type.Object(
  {
    CurrentVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
      }),
    ]),
    TargetBrokerEBSVolumeInfo: Type.Intersect([
      ListOfBrokerEBSVolumeInfoSchema,
      Type.Any({
        description:
          '\n            <p>Describes the target volume size and the ID of the broker to apply the update to.</p>\n         ',
      }),
    ]),
  },
  { ref: 'UpdateBrokerStorageRequest' },
)

export type UpdateBrokerStorageRequest = Static<typeof UpdateBrokerStorageRequestSchema>

export const UpdateClusterConfigurationRequestSchema = Type.Object(
  {
    ConfigurationInfo: Type.Intersect([
      ConfigurationInfoSchema,
      Type.Any({
        description:
          '\n            <p>Represents the configuration that you want MSK to use for the brokers in a cluster.</p>\n         ',
      }),
    ]),
    CurrentVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '\n            <p>The version of the cluster that needs to be updated.</p>\n         ',
      }),
    ]),
  },
  { ref: 'UpdateClusterConfigurationRequest' },
)

export type UpdateClusterConfigurationRequest = Static<
  typeof UpdateClusterConfigurationRequestSchema
>

export const UpdateClusterKafkaVersionRequestSchema = Type.Object(
  {
    ConfigurationInfo: Type.Optional(
      Type.Intersect([
        ConfigurationInfoSchema,
        Type.Any({
          description:
            '\n            <p>The custom configuration that should be applied on the new version of cluster.</p>\n            ',
        }),
      ]),
    ),
    CurrentVersion: Type.Intersect([
      StringSchema,
      Type.Any({ description: '\n            <p>Current cluster version.</p>\n            ' }),
    ]),
    TargetKafkaVersion: Type.Intersect([
      StringSchema,
      Type.Any({ description: '\n            <p>Target Kafka version.</p>\n            ' }),
    ]),
  },
  { ref: 'UpdateClusterKafkaVersionRequest' },
)

export type UpdateClusterKafkaVersionRequest = Static<typeof UpdateClusterKafkaVersionRequestSchema>

export const UpdateMonitoringRequestSchema = Type.Object(
  {
    CurrentVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
      }),
    ]),
    EnhancedMonitoring: Type.Optional(
      Type.Intersect([
        EnhancedMonitoringSchema,
        Type.Any({
          description:
            '\n            <p>Specifies which Apache Kafka metrics Amazon MSK gathers and sends to Amazon CloudWatch for this cluster.</p>\n         ',
        }),
      ]),
    ),
    OpenMonitoring: Type.Optional(
      Type.Intersect([
        OpenMonitoringInfoSchema,
        Type.Any({
          description: '\n            <p>The settings for open monitoring.</p>\n         ',
        }),
      ]),
    ),
    LoggingInfo: Type.Optional(Type.Intersect([LoggingInfoSchema, Type.Any()])),
  },
  { ref: 'UpdateMonitoringRequest', description: 'Request body for UpdateMonitoring.' },
)

export type UpdateMonitoringRequest = Static<typeof UpdateMonitoringRequestSchema>

export const UpdateSecurityRequestSchema = Type.Object(
  {
    ClientAuthentication: Type.Optional(
      Type.Intersect([
        ClientAuthenticationSchema,
        Type.Any({
          description:
            '\n            <p>Includes all client authentication related information.</p>\n         ',
        }),
      ]),
    ),
    CurrentVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
      }),
    ]),
    EncryptionInfo: Type.Optional(
      Type.Intersect([
        EncryptionInfoSchema,
        Type.Any({
          description:
            '\n            <p>Includes all encryption-related information.</p>\n         ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSecurityRequest' },
)

export type UpdateSecurityRequest = Static<typeof UpdateSecurityRequestSchema>

export const UpdateStorageRequestSchema = Type.Object(
  {
    CurrentVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
      }),
    ]),
    ProvisionedThroughput: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputSchema,
        Type.Any({
          description:
            '\n            <p>EBS volume provisioned throughput information.</p>\n         ',
        }),
      ]),
    ),
    StorageMode: Type.Optional(
      Type.Intersect([
        StorageModeSchema,
        Type.Any({
          description:
            '\n            <p>Controls storage mode for supported storage tiers.</p>\n         ',
        }),
      ]),
    ),
    VolumeSizeGB: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: '\n            <p>size of the EBS volume to update.</p>\n         ',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateStorageRequest',
    description:
      '\n            <p>Request object for UpdateStorage api. Its used to update the storage attributes for the cluster.</p>\n         ',
  },
)

export type UpdateStorageRequest = Static<typeof UpdateStorageRequestSchema>

export const UpdateConfigurationRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '\n            <p>The description of the configuration revision.</p>\n         ',
        }),
      ]),
    ),
    ServerProperties: Type.Intersect([
      BlobSchema,
      Type.Any({
        description:
          '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
      }),
    ]),
  },
  { ref: 'UpdateConfigurationRequest' },
)

export type UpdateConfigurationRequest = Static<typeof UpdateConfigurationRequestSchema>

export const UpdateConnectivityRequestSchema = Type.Object(
  {
    ConnectivityInfo: Type.Intersect([
      ConnectivityInfoSchema,
      Type.Any({
        description:
          '\n            <p>Information about the broker access configuration.</p>\n         ',
      }),
    ]),
    CurrentVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
      }),
    ]),
  },
  { ref: 'UpdateConnectivityRequest', description: 'Request body for UpdateConnectivity.' },
)

export type UpdateConnectivityRequest = Static<typeof UpdateConnectivityRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
