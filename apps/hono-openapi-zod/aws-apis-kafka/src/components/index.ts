import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StringSchema = z.string().meta({ ref: '__string' })

export type String = z.infer<typeof StringSchema>

export const UnprocessedScramSecretSchema = z
  .object({
    ErrorCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Error code for associate/disassociate failure.</p>\n         ',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Error message for associate/disassociate failure.</p>\n         ',
          }),
      )
      .exactOptional(),
    SecretArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: '\n            <p>AWS Secrets Manager secret ARN.</p>\n         ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Error info for scram secret associate/disassociate failure.</p>\n         ',
  })
  .meta({ ref: 'UnprocessedScramSecret' })

export type UnprocessedScramSecret = z.infer<typeof UnprocessedScramSecretSchema>

export const ListOfUnprocessedScramSecretSchema = z
  .array(UnprocessedScramSecretSchema)
  .meta({ ref: '__listOfUnprocessedScramSecret' })

export type ListOfUnprocessedScramSecret = z.infer<typeof ListOfUnprocessedScramSecretSchema>

export const BatchAssociateScramSecretResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    UnprocessedScramSecrets: z
      .intersection(
        ListOfUnprocessedScramSecretSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>List of errors when associating secrets to cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchAssociateScramSecretResponse' })

export type BatchAssociateScramSecretResponse = z.infer<
  typeof BatchAssociateScramSecretResponseSchema
>

export const BadRequestExceptionSchema = z.any().meta({ ref: 'BadRequestException' })

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const UnauthorizedExceptionSchema = z.any().meta({ ref: 'UnauthorizedException' })

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const InternalServerErrorExceptionSchema = z
  .any()
  .meta({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = z.any().meta({ ref: 'ForbiddenException' })

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = z.any().meta({ ref: 'NotFoundException' })

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const ServiceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any().meta({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const ClusterStateSchema = z
  .enum([
    'ACTIVE',
    'CREATING',
    'DELETING',
    'FAILED',
    'HEALING',
    'MAINTENANCE',
    'REBOOTING_BROKER',
    'UPDATING',
  ])
  .meta({ description: '\n            <p>The state of the Apache Kafka cluster.</p>\n         ' })
  .meta({ ref: 'ClusterState' })

export type ClusterState = z.infer<typeof ClusterStateSchema>

export const CreateClusterResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: '\n            <p>The name of the MSK cluster.</p>\n         ' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ClusterStateSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateClusterResponse' })

export type CreateClusterResponse = z.infer<typeof CreateClusterResponseSchema>

export const BrokerAZDistributionSchema = z
  .literal('DEFAULT')
  .meta({
    description:
      "\n            <p>The distribution of broker nodes across Availability Zones. This is an optional parameter. If you don't specify it, Amazon MSK gives it the value DEFAULT. You can also explicitly set this parameter to the value DEFAULT. No other values are currently allowed.</p>\n         <p>Amazon MSK distributes the broker nodes evenly across the Availability Zones that correspond to the subnets you provide when you create the cluster.</p>\n         ",
  })
  .meta({ ref: 'BrokerAZDistribution' })

export type BrokerAZDistribution = z.infer<typeof BrokerAZDistributionSchema>

export const ListOfStringSchema = z.array(StringSchema).meta({ ref: '__listOf__string' })

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const StringMin5Max32Schema = z.string().min(5).max(32).meta({ ref: '__stringMin5Max32' })

export type StringMin5Max32 = z.infer<typeof StringMin5Max32Schema>

export const BooleanSchema = z.boolean().meta({ ref: '__boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const IntegerSchema = z.int().meta({ ref: '__integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const ProvisionedThroughputSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Provisioned throughput is enabled or not.</p>\n         ',
          }),
      )
      .exactOptional(),
    VolumeThroughput: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Throughput value of the EBS volumes for the data drive on each kafka broker node in MiB per second.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Contains information about provisioned throughput for EBS storage volumes attached to kafka broker nodes.</p>\n         ',
  })
  .meta({ ref: 'ProvisionedThroughput' })

export type ProvisionedThroughput = z.infer<typeof ProvisionedThroughputSchema>

export const IntegerMin1Max16384Schema = z
  .int()
  .min(1)
  .max(16384)
  .meta({ ref: '__integerMin1Max16384' })

export type IntegerMin1Max16384 = z.infer<typeof IntegerMin1Max16384Schema>

export const EBSStorageInfoSchema = z
  .object({
    ProvisionedThroughput: z
      .intersection(
        ProvisionedThroughputSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>EBS volume provisioned throughput information.</p>\n         ',
          }),
      )
      .exactOptional(),
    VolumeSize: z
      .intersection(
        IntegerMin1Max16384Schema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The size in GiB of the EBS volume for the data drive on each broker node.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Contains information about the EBS storage volumes attached to Apache Kafka broker nodes.</p>\n         ',
  })
  .meta({ ref: 'EBSStorageInfo' })

export type EBSStorageInfo = z.infer<typeof EBSStorageInfoSchema>

export const StorageInfoSchema = z
  .object({
    EbsStorageInfo: z
      .intersection(
        EBSStorageInfoSchema,
        z.any().meta({ description: '\n            <p>EBS volume information.</p>\n         ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Contains information about storage volumes attached to MSK broker nodes.</p>\n         ',
  })
  .meta({ ref: 'StorageInfo' })

export type StorageInfo = z.infer<typeof StorageInfoSchema>

export const PublicAccessSchema = z
  .object({
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The value DISABLED indicates that public access is turned off. SERVICE_PROVIDED_EIPS indicates that public access is turned on.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Public access control for brokers.' })
  .meta({ ref: 'PublicAccess' })

export type PublicAccess = z.infer<typeof PublicAccessSchema>

export const VpcConnectivityScramSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>SASL/SCRAM authentication is on or off for VPC connectivity.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Details for SASL/SCRAM client authentication for VPC connectivity.</p>\n         ',
  })
  .meta({ ref: 'VpcConnectivityScram' })

export type VpcConnectivityScram = z.infer<typeof VpcConnectivityScramSchema>

export const VpcConnectivityIamSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>SASL/IAM authentication is on or off for VPC connectivity.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Details for IAM access control for VPC connectivity.</p>\n         ',
  })
  .meta({ ref: 'VpcConnectivityIam' })

export type VpcConnectivityIam = z.infer<typeof VpcConnectivityIamSchema>

export const VpcConnectivitySaslSchema = z
  .object({
    Scram: z
      .intersection(
        VpcConnectivityScramSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Details for SASL/SCRAM client authentication for VPC connectivity.</p>\n         ',
          }),
      )
      .exactOptional(),
    Iam: z
      .intersection(
        VpcConnectivityIamSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Details for SASL/IAM client authentication for VPC connectivity.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Details for SASL client authentication for VPC connectivity.</p>\n         ',
  })
  .meta({ ref: 'VpcConnectivitySasl' })

export type VpcConnectivitySasl = z.infer<typeof VpcConnectivitySaslSchema>

export const VpcConnectivityTlsSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>TLS authentication is on or off for VPC connectivity.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Details for TLS client authentication for VPC connectivity.</p>\n         ',
  })
  .meta({ ref: 'VpcConnectivityTls' })

export type VpcConnectivityTls = z.infer<typeof VpcConnectivityTlsSchema>

export const VpcConnectivityClientAuthenticationSchema = z
  .object({
    Sasl: z
      .intersection(
        VpcConnectivitySaslSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>SASL authentication type details for VPC connectivity.</p>\n         ',
          }),
      )
      .exactOptional(),
    Tls: z
      .intersection(
        VpcConnectivityTlsSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>TLS authentication type details for VPC connectivity.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Includes all client authentication information for VPC connectivity.</p>\n         ',
  })
  .meta({ ref: 'VpcConnectivityClientAuthentication' })

export type VpcConnectivityClientAuthentication = z.infer<
  typeof VpcConnectivityClientAuthenticationSchema
>

export const VpcConnectivitySchema = z
  .object({
    ClientAuthentication: z
      .intersection(
        VpcConnectivityClientAuthenticationSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all client authentication information for VPC connectivity.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'VPC connectivity access control for brokers.' })
  .meta({ ref: 'VpcConnectivity' })

export type VpcConnectivity = z.infer<typeof VpcConnectivitySchema>

export const ConnectivityInfoSchema = z
  .object({
    PublicAccess: z
      .intersection(
        PublicAccessSchema,
        z
          .any()
          .meta({
            description: '\n            <p>Public access control for brokers.</p>\n         ',
          }),
      )
      .exactOptional(),
    VpcConnectivity: z
      .intersection(
        VpcConnectivitySchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>VPC connectivity access control for brokers.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Information about the broker access configuration.</p>\n         ',
  })
  .meta({ ref: 'ConnectivityInfo' })

export type ConnectivityInfo = z.infer<typeof ConnectivityInfoSchema>

export const ScramSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>SASL/SCRAM authentication is enabled or not.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: '\n            <p>Details for SASL/SCRAM client authentication.</p>\n         ',
  })
  .meta({ ref: 'Scram' })

export type Scram = z.infer<typeof ScramSchema>

export const IamSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Indicates whether IAM access control is enabled.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>Details for IAM access control.</p>\n         ' })
  .meta({ ref: 'Iam' })

export type Iam = z.infer<typeof IamSchema>

export const SaslSchema = z
  .object({
    Scram: z
      .intersection(
        ScramSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Details for SASL/SCRAM client authentication.</p>\n         ',
          }),
      )
      .exactOptional(),
    Iam: z
      .intersection(
        IamSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Indicates whether IAM access control is enabled.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: '\n            <p>Details for client authentication using SASL.</p>\n         ',
  })
  .meta({ ref: 'Sasl' })

export type Sasl = z.infer<typeof SaslSchema>

export const TlsSchema = z
  .object({
    CertificateAuthorityArnList: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>List of ACM Certificate Authority ARNs.</p>\n         ',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Specifies whether you want to turn on or turn off TLS authentication.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: '\n            <p>Details for client authentication using TLS.</p>\n         ',
  })
  .meta({ ref: 'Tls' })

export type Tls = z.infer<typeof TlsSchema>

export const UnauthenticatedSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Specifies whether you want to turn on or turn off unauthenticated traffic to your cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'Unauthenticated' })

export type Unauthenticated = z.infer<typeof UnauthenticatedSchema>

export const LongSchema = z.int().meta({ ref: '__long' })

export type Long = z.infer<typeof LongSchema>

export const EncryptionAtRestSchema = z
  .object({
    DataVolumeKMSKeyId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "\n            <p>The ARN of the AWS KMS key for encrypting data at rest. If you don't specify a KMS key, MSK creates one for you and uses it.</p>\n         ",
        }),
    ),
  })
  .meta({ description: '\n            <p>The data-volume encryption details.</p>\n         ' })
  .meta({ ref: 'EncryptionAtRest' })

export type EncryptionAtRest = z.infer<typeof EncryptionAtRestSchema>

export const ClientBrokerSchema = z
  .enum(['TLS', 'TLS_PLAINTEXT', 'PLAINTEXT'])
  .meta({
    description: '\n            <p>Client-broker encryption in transit setting.</p>\n         ',
  })
  .meta({ ref: 'ClientBroker' })

export type ClientBroker = z.infer<typeof ClientBrokerSchema>

export const EncryptionInTransitSchema = z
  .object({
    ClientBroker: z
      .intersection(
        ClientBrokerSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Indicates the encryption setting for data in transit between clients and brokers. The following are the possible values.</p>\n            <p>\n               TLS means that client-broker communication is enabled with TLS only.</p>\n            <p>\n               TLS_PLAINTEXT means that client-broker communication is enabled for both TLS-encrypted, as well as plaintext data.</p>\n            <p>\n               PLAINTEXT means that client-broker communication is enabled in plaintext only.</p>\n            <p>The default value is TLS_PLAINTEXT.</p>\n         ',
          }),
      )
      .exactOptional(),
    InCluster: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>When set to true, it indicates that data communication among the broker nodes of the cluster is encrypted. When set to false, the communication happens in plaintext.</p>\n            <p>The default value is true.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: '\n            <p>The settings for encrypting data in transit.</p>\n         ',
  })
  .meta({ ref: 'EncryptionInTransit' })

export type EncryptionInTransit = z.infer<typeof EncryptionInTransitSchema>

export const JmxExporterInfoSchema = z
  .object({
    EnabledInBroker: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
        }),
    ),
  })
  .meta({
    description:
      '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
  })
  .meta({ ref: 'JmxExporterInfo' })

export type JmxExporterInfo = z.infer<typeof JmxExporterInfoSchema>

export const NodeExporterInfoSchema = z
  .object({
    EnabledInBroker: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
        }),
    ),
  })
  .meta({
    description:
      '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
  })
  .meta({ ref: 'NodeExporterInfo' })

export type NodeExporterInfo = z.infer<typeof NodeExporterInfoSchema>

export const PrometheusInfoSchema = z
  .object({
    JmxExporter: z
      .intersection(
        JmxExporterInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
          }),
      )
      .exactOptional(),
    NodeExporter: z
      .intersection(
        NodeExporterInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>Prometheus settings.</p>\n         ' })
  .meta({ ref: 'PrometheusInfo' })

export type PrometheusInfo = z.infer<typeof PrometheusInfoSchema>

export const CloudWatchLogsSchema = z
  .object({
    Enabled: z.intersection(BooleanSchema, z.any()),
    LogGroup: z.intersection(StringSchema, z.any()).exactOptional(),
  })
  .meta({ ref: 'CloudWatchLogs' })

export type CloudWatchLogs = z.infer<typeof CloudWatchLogsSchema>

export const FirehoseSchema = z
  .object({
    DeliveryStream: z.intersection(StringSchema, z.any()).exactOptional(),
    Enabled: z.intersection(BooleanSchema, z.any()),
  })
  .meta({ ref: 'Firehose' })

export type Firehose = z.infer<typeof FirehoseSchema>

export const S3Schema = z
  .object({
    Bucket: z.intersection(StringSchema, z.any()).exactOptional(),
    Enabled: z.intersection(BooleanSchema, z.any()),
    Prefix: z.intersection(StringSchema, z.any()).exactOptional(),
  })
  .meta({ ref: 'S3' })

export type S3 = z.infer<typeof S3Schema>

export const BrokerLogsSchema = z
  .object({
    CloudWatchLogs: z.intersection(CloudWatchLogsSchema, z.any()).exactOptional(),
    Firehose: z.intersection(FirehoseSchema, z.any()).exactOptional(),
    S3: z.intersection(S3Schema, z.any()).exactOptional(),
  })
  .meta({ ref: 'BrokerLogs' })

export type BrokerLogs = z.infer<typeof BrokerLogsSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ClusterTypeSchema = z
  .enum(['PROVISIONED', 'SERVERLESS'])
  .meta({ description: '\n            <p>The type of cluster.</p>\n         ' })
  .meta({ ref: 'ClusterType' })

export type ClusterType = z.infer<typeof ClusterTypeSchema>

export const CreateClusterV2ResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: '\n            <p>The name of the MSK cluster.</p>\n         ' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ClusterStateSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterType: z
      .intersection(
        ClusterTypeSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The type of the cluster. The possible states are PROVISIONED or SERVERLESS.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateClusterV2Response' })

export type CreateClusterV2Response = z.infer<typeof CreateClusterV2ResponseSchema>

export const BrokerNodeGroupInfoSchema = z
  .object({
    BrokerAZDistribution: z
      .intersection(
        BrokerAZDistributionSchema,
        z
          .any()
          .meta({
            description:
              "\n            <p>The distribution of broker nodes across Availability Zones. This is an optional parameter. If you don't specify it, Amazon MSK gives it the value DEFAULT. You can also explicitly set this parameter to the value DEFAULT. No other values are currently allowed.</p>\n         <p>Amazon MSK distributes the broker nodes evenly across the Availability Zones that correspond to the subnets you provide when you create the cluster.</p>\n         ",
          }),
      )
      .exactOptional(),
    ClientSubnets: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            "\n            <p>The list of subnets to connect to in the client virtual private cloud (VPC). AWS creates elastic network interfaces inside these subnets. Client applications use elastic network interfaces to produce and consume data. Client subnets can't occupy the Availability Zone with ID use use1-az3.</p>\n         ",
        }),
    ),
    InstanceType: z.intersection(
      StringMin5Max32Schema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The type of Amazon EC2 instances to use for Apache Kafka brokers. The following instance types are allowed: kafka.m5.large, kafka.m5.xlarge, kafka.m5.2xlarge,\nkafka.m5.4xlarge, kafka.m5.12xlarge, and kafka.m5.24xlarge.</p>\n         ',
        }),
    ),
    SecurityGroups: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              "\n            <p>The AWS security groups to associate with the elastic network interfaces in order to specify who can connect to and communicate with the Amazon MSK cluster. If you don't specify a security group, Amazon MSK uses the default security group associated with the VPC.</p>\n         ",
          }),
      )
      .exactOptional(),
    StorageInfo: z
      .intersection(
        StorageInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Contains information about storage volumes attached to MSK broker nodes.</p>\n         ',
          }),
      )
      .exactOptional(),
    ConnectivityInfo: z
      .intersection(
        ConnectivityInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about the broker access configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
    ZoneIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The list of zoneIds for the cluster in the virtual private cloud (VPC).</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Describes the setup to be used for Apache Kafka broker nodes in the cluster.</p>\n         ',
  })
  .meta({ ref: 'BrokerNodeGroupInfo' })

export type BrokerNodeGroupInfo = z.infer<typeof BrokerNodeGroupInfoSchema>

export const ClientAuthenticationSchema = z
  .object({
    Sasl: z
      .intersection(
        SaslSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
          }),
      )
      .exactOptional(),
    Tls: z
      .intersection(
        TlsSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Details for ClientAuthentication using TLS.</p>\n         ',
          }),
      )
      .exactOptional(),
    Unauthenticated: z
      .intersection(
        UnauthenticatedSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Contains information about unauthenticated traffic to the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: '\n            <p>Includes all client authentication information.</p>\n         ',
  })
  .meta({ ref: 'ClientAuthentication' })

export type ClientAuthentication = z.infer<typeof ClientAuthenticationSchema>

export const ConfigurationInfoSchema = z
  .object({
    Arn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: '\n            <p>ARN of the configuration to use.</p>\n         ' }),
    ),
    Revision: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description: '\n            <p>The revision of the configuration to use.</p>\n         ',
        }),
    ),
  })
  .meta({
    description:
      '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
  })
  .meta({ ref: 'ConfigurationInfo' })

export type ConfigurationInfo = z.infer<typeof ConfigurationInfoSchema>

export const EncryptionInfoSchema = z
  .object({
    EncryptionAtRest: z
      .intersection(
        EncryptionAtRestSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The data-volume encryption details.</p>\n         ',
          }),
      )
      .exactOptional(),
    EncryptionInTransit: z
      .intersection(
        EncryptionInTransitSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The details for encryption in transit.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
  })
  .meta({ ref: 'EncryptionInfo' })

export type EncryptionInfo = z.infer<typeof EncryptionInfoSchema>

export const EnhancedMonitoringSchema = z
  .enum(['DEFAULT', 'PER_BROKER', 'PER_TOPIC_PER_BROKER', 'PER_TOPIC_PER_PARTITION'])
  .meta({
    description:
      '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
  })
  .meta({ ref: 'EnhancedMonitoring' })

export type EnhancedMonitoring = z.infer<typeof EnhancedMonitoringSchema>

export const OpenMonitoringInfoSchema = z
  .object({
    Prometheus: z.intersection(
      PrometheusInfoSchema,
      z.any().meta({ description: '\n            <p>Prometheus settings.</p>\n         ' }),
    ),
  })
  .meta({
    description: '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
  })
  .meta({ ref: 'OpenMonitoringInfo' })

export type OpenMonitoringInfo = z.infer<typeof OpenMonitoringInfoSchema>

export const StringMin1Max128Schema = z.string().min(1).max(128).meta({ ref: '__stringMin1Max128' })

export type StringMin1Max128 = z.infer<typeof StringMin1Max128Schema>

export const LoggingInfoSchema = z
  .object({ BrokerLogs: z.intersection(BrokerLogsSchema, z.any()) })
  .meta({ ref: 'LoggingInfo' })

export type LoggingInfo = z.infer<typeof LoggingInfoSchema>

export const IntegerMin1Max15Schema = z.int().min(1).max(15).meta({ ref: '__integerMin1Max15' })

export type IntegerMin1Max15 = z.infer<typeof IntegerMin1Max15Schema>

export const StorageModeSchema = z
  .enum(['LOCAL', 'TIERED'])
  .meta({ description: 'Controls storage mode for various supported storage tiers.' })
  .meta({ ref: 'StorageMode' })

export type StorageMode = z.infer<typeof StorageModeSchema>

export const VpcConfigSchema = z
  .object({
    SubnetIds: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The IDs of the subnets associated with the cluster.</p>\n         ',
        }),
    ),
    SecurityGroupIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The IDs of the security groups associated with the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
  })
  .meta({ ref: 'VpcConfig' })

export type VpcConfig = z.infer<typeof VpcConfigSchema>

export const ListOfVpcConfigSchema = z.array(VpcConfigSchema).meta({ ref: '__listOfVpcConfig' })

export type ListOfVpcConfig = z.infer<typeof ListOfVpcConfigSchema>

export const ServerlessSaslSchema = z
  .object({
    Iam: z
      .intersection(
        IamSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Indicates whether IAM access control is enabled.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: '\n            <p>Details for client authentication using SASL.</p>\n         ',
  })
  .meta({ ref: 'ServerlessSasl' })

export type ServerlessSasl = z.infer<typeof ServerlessSaslSchema>

export const ServerlessClientAuthenticationSchema = z
  .object({
    Sasl: z
      .intersection(
        ServerlessSaslSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: '\n            <p>Includes all client authentication information.</p>\n         ',
  })
  .meta({ ref: 'ServerlessClientAuthentication' })

export type ServerlessClientAuthentication = z.infer<typeof ServerlessClientAuthenticationSchema>

export const TimestampIso8601Schema = z.iso
  .datetime({ offset: true })
  .meta({ ref: '__timestampIso8601' })

export type TimestampIso8601 = z.infer<typeof TimestampIso8601Schema>

export const ConfigurationRevisionSchema = z
  .object({
    CreationTime: z.intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The time when the configuration revision was created.</p>\n         ',
        }),
    ),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The description of the configuration revision.</p>\n         ',
          }),
      )
      .exactOptional(),
    Revision: z.intersection(
      LongSchema,
      z.any().meta({ description: '\n            <p>The revision number.</p>\n         ' }),
    ),
  })
  .meta({ description: '\n            <p>Describes a configuration revision.</p>\n         ' })
  .meta({ ref: 'ConfigurationRevision' })

export type ConfigurationRevision = z.infer<typeof ConfigurationRevisionSchema>

export const ConfigurationStateSchema = z
  .enum(['ACTIVE', 'DELETING', 'DELETE_FAILED'])
  .meta({ description: '\n            <p>The state of a configuration.</p>\n         ' })
  .meta({ ref: 'ConfigurationState' })

export type ConfigurationState = z.infer<typeof ConfigurationStateSchema>

export const CreateConfigurationResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The time when the configuration was created.</p>\n         ',
          }),
      )
      .exactOptional(),
    LatestRevision: z
      .intersection(
        ConfigurationRevisionSchema,
        z
          .any()
          .meta({
            description: '\n            <p>Latest revision of the configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: '\n            <p>The name of the configuration.</p>\n         ' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ConfigurationStateSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateConfigurationResponse' })

export type CreateConfigurationResponse = z.infer<typeof CreateConfigurationResponseSchema>

export const VpcConnectionStateSchema = z
  .enum([
    'CREATING',
    'AVAILABLE',
    'INACTIVE',
    'DEACTIVATING',
    'DELETING',
    'FAILED',
    'REJECTED',
    'REJECTING',
  ])
  .meta({ description: '\n            <p>The state of a VPC connection.</p>\n         ' })
  .meta({ ref: 'VpcConnectionState' })

export type VpcConnectionState = z.infer<typeof VpcConnectionStateSchema>

export const MapOfStringSchema = z.record(z.string(), StringSchema).meta({ ref: '__mapOf__string' })

export type MapOfString = z.infer<typeof MapOfStringSchema>

export const CreateVpcConnectionResponseSchema = z
  .object({
    VpcConnectionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>The VPC connection ARN.</p>\n         ' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        VpcConnectionStateSchema,
        z
          .any()
          .meta({ description: '\n            <p>The State of Vpc Connection.</p>\n         ' }),
      )
      .exactOptional(),
    Authentication: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The authentication type of VPC connection.</p>\n         ',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The VPC ID of the VPC connection.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClientSubnets: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({ description: '\n            <p>The list of client subnets.</p>\n         ' }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({ description: '\n            <p>The list of security groups.</p>\n         ' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description: '\n            <p>The creation time of VPC connection.</p>\n         ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>A map of tags for the VPC connection.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateVpcConnectionResponse' })

export type CreateVpcConnectionResponse = z.infer<typeof CreateVpcConnectionResponseSchema>

export const DeleteClusterResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ClusterStateSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteClusterResponse' })

export type DeleteClusterResponse = z.infer<typeof DeleteClusterResponseSchema>

export const DeleteClusterPolicyResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteClusterPolicyResponse' })

export type DeleteClusterPolicyResponse = z.infer<typeof DeleteClusterPolicyResponseSchema>

export const DeleteConfigurationResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies an MSK configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ConfigurationStateSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteConfigurationResponse' })

export type DeleteConfigurationResponse = z.infer<typeof DeleteConfigurationResponseSchema>

export const DeleteVpcConnectionResponseSchema = z
  .object({
    VpcConnectionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies an MSK VPC connection.</p>\n         ',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        VpcConnectionStateSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The state of the VPC connection.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteVpcConnectionResponse' })

export type DeleteVpcConnectionResponse = z.infer<typeof DeleteVpcConnectionResponseSchema>

export const BrokerSoftwareInfoSchema = z
  .object({
    ConfigurationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "\n            <p>The Amazon Resource Name (ARN) of the configuration used for the cluster. This field isn't visible in this preview release.</p>\n         ",
          }),
      )
      .exactOptional(),
    ConfigurationRevision: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "\n            <p>The revision of the configuration to use. This field isn't visible in this preview release.</p>\n         ",
          }),
      )
      .exactOptional(),
    KafkaVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: '\n            <p>The version of Apache Kafka.</p>\n         ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Information about the current software installed on the cluster.</p>\n         ',
  })
  .meta({ ref: 'BrokerSoftwareInfo' })

export type BrokerSoftwareInfo = z.infer<typeof BrokerSoftwareInfoSchema>

export const JmxExporterSchema = z
  .object({
    EnabledInBroker: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
        }),
    ),
  })
  .meta({
    description:
      '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
  })
  .meta({ ref: 'JmxExporter' })

export type JmxExporter = z.infer<typeof JmxExporterSchema>

export const NodeExporterSchema = z
  .object({
    EnabledInBroker: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
        }),
    ),
  })
  .meta({
    description:
      '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
  })
  .meta({ ref: 'NodeExporter' })

export type NodeExporter = z.infer<typeof NodeExporterSchema>

export const PrometheusSchema = z
  .object({
    JmxExporter: z
      .intersection(
        JmxExporterSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
          }),
      )
      .exactOptional(),
    NodeExporter: z
      .intersection(
        NodeExporterSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>Prometheus settings.</p>\n         ' })
  .meta({ ref: 'Prometheus' })

export type Prometheus = z.infer<typeof PrometheusSchema>

export const OpenMonitoringSchema = z
  .object({
    Prometheus: z.intersection(
      PrometheusSchema,
      z.any().meta({ description: '\n            <p>Prometheus settings.</p>\n         ' }),
    ),
  })
  .meta({
    description: '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
  })
  .meta({ ref: 'OpenMonitoring' })

export type OpenMonitoring = z.infer<typeof OpenMonitoringSchema>

export const StateInfoSchema = z
  .object({
    Code: z.intersection(StringSchema, z.any()).exactOptional(),
    Message: z.intersection(StringSchema, z.any()).exactOptional(),
  })
  .meta({ ref: 'StateInfo' })

export type StateInfo = z.infer<typeof StateInfoSchema>

export const ClusterInfoSchema = z
  .object({
    ActiveOperationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>Arn of active cluster operation.</p>\n         ',
          }),
      )
      .exactOptional(),
    BrokerNodeGroupInfo: z
      .intersection(
        BrokerNodeGroupInfoSchema,
        z
          .any()
          .meta({
            description: '\n            <p>Information about the broker nodes.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClientAuthentication: z
      .intersection(
        ClientAuthenticationSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all client authentication information.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>The name of the cluster.</p>\n         ' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description: '\n            <p>The time when the cluster was created.</p>\n         ',
          }),
      )
      .exactOptional(),
    CurrentBrokerSoftwareInfo: z
      .intersection(
        BrokerSoftwareInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about the version of software currently deployed on the Apache Kafka brokers in the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    CurrentVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The current version of the MSK cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    EncryptionInfo: z
      .intersection(
        EncryptionInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all encryption-related information.</p>\n         ',
          }),
      )
      .exactOptional(),
    EnhancedMonitoring: z
      .intersection(
        EnhancedMonitoringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
          }),
      )
      .exactOptional(),
    OpenMonitoring: z
      .intersection(
        OpenMonitoringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Settings for open monitoring using Prometheus.</p>\n         ',
          }),
      )
      .exactOptional(),
    LoggingInfo: z.intersection(LoggingInfoSchema, z.any()).exactOptional(),
    NumberOfBrokerNodes: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ClusterStateSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
          }),
      )
      .exactOptional(),
    StateInfo: z.intersection(StateInfoSchema, z.any()).exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({ description: '\n            <p>Tags attached to the cluster.</p>\n         ' }),
      )
      .exactOptional(),
    ZookeeperConnectString: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The connection string to use to connect to the Apache ZooKeeper cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ZookeeperConnectStringTls: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The connection string to use to connect to zookeeper cluster on Tls port.</p>\n         ',
          }),
      )
      .exactOptional(),
    StorageMode: z
      .intersection(
        StorageModeSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>Returns information about a cluster.</p>\n         ' })
  .meta({ ref: 'ClusterInfo' })

export type ClusterInfo = z.infer<typeof ClusterInfoSchema>

export const DescribeClusterResponseSchema = z
  .object({
    ClusterInfo: z
      .intersection(
        ClusterInfoSchema,
        z.any().meta({ description: '\n            <p>The cluster information.</p>\n         ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeClusterResponse' })

export type DescribeClusterResponse = z.infer<typeof DescribeClusterResponseSchema>

export const ProvisionedSchema = z
  .object({
    BrokerNodeGroupInfo: z.intersection(
      BrokerNodeGroupInfoSchema,
      z
        .any()
        .meta({ description: '\n            <p>Information about the brokers.</p>\n         ' }),
    ),
    CurrentBrokerSoftwareInfo: z
      .intersection(
        BrokerSoftwareInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about the Apache Kafka version deployed on the brokers.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClientAuthentication: z
      .intersection(
        ClientAuthenticationSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all client authentication information.</p>\n         ',
          }),
      )
      .exactOptional(),
    EncryptionInfo: z
      .intersection(
        EncryptionInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all encryption-related information.</p>\n         ',
          }),
      )
      .exactOptional(),
    EnhancedMonitoring: z
      .intersection(
        EnhancedMonitoringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
          }),
      )
      .exactOptional(),
    OpenMonitoring: z
      .intersection(
        OpenMonitoringInfoSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The settings for open monitoring.</p>\n         ',
          }),
      )
      .exactOptional(),
    LoggingInfo: z
      .intersection(
        LoggingInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Log delivery information for the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    NumberOfBrokerNodes: z.intersection(
      IntegerMin1Max15Schema,
      z
        .any()
        .meta({
          description: '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
        }),
    ),
    ZookeeperConnectString: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The connection string to use to connect to the Apache ZooKeeper cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ZookeeperConnectStringTls: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The connection string to use to connect to the Apache ZooKeeper cluster on a TLS port.</p>\n         ',
          }),
      )
      .exactOptional(),
    StorageMode: z
      .intersection(
        StorageModeSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>Provisioned cluster.</p>\n         ' })
  .meta({ ref: 'Provisioned' })

export type Provisioned = z.infer<typeof ProvisionedSchema>

export const ServerlessSchema = z
  .object({
    VpcConfigs: z.intersection(
      ListOfVpcConfigSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
        }),
    ),
    ClientAuthentication: z
      .intersection(
        ServerlessClientAuthenticationSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all client authentication information.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>Serverless cluster.</p>\n         ' })
  .meta({ ref: 'Serverless' })

export type Serverless = z.infer<typeof ServerlessSchema>

export const ClusterSchema = z
  .object({
    ActiveOperationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies a cluster operation.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterType: z
      .intersection(
        ClusterTypeSchema,
        z.any().meta({ description: '\n            <p>Cluster Type.</p>\n         ' }),
      )
      .exactOptional(),
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>The name of the cluster.</p>\n         ' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description: '\n            <p>The time when the cluster was created.</p>\n         ',
          }),
      )
      .exactOptional(),
    CurrentVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The current version of the MSK cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ClusterStateSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
          }),
      )
      .exactOptional(),
    StateInfo: z
      .intersection(
        StateInfoSchema,
        z
          .any()
          .meta({
            description: '\n            <p>State Info for the Amazon MSK cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({ description: '\n            <p>Tags attached to the cluster.</p>\n         ' }),
      )
      .exactOptional(),
    Provisioned: z
      .intersection(
        ProvisionedSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about the provisioned cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    Serverless: z
      .intersection(
        ServerlessSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about the serverless cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>Returns information about a cluster.</p>\n         ' })
  .meta({ ref: 'Cluster' })

export type Cluster = z.infer<typeof ClusterSchema>

export const DescribeClusterV2ResponseSchema = z
  .object({
    ClusterInfo: z
      .intersection(
        ClusterSchema,
        z.any().meta({ description: '\n            <p>The cluster information.</p>\n         ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeClusterV2Response' })

export type DescribeClusterV2Response = z.infer<typeof DescribeClusterV2ResponseSchema>

export const ErrorInfoSchema = z
  .object({
    ErrorCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>A number describing the error programmatically.</p>\n         ',
          }),
      )
      .exactOptional(),
    ErrorString: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>An optional field to provide more details about the error.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Returns information about an error state of the cluster.</p>\n         ',
  })
  .meta({ ref: 'ErrorInfo' })

export type ErrorInfo = z.infer<typeof ErrorInfoSchema>

export const ClusterOperationStepInfoSchema = z
  .object({
    StepStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>The steps current status.</p>\n         ' }),
      )
      .exactOptional(),
  })
  .meta({
    description: '\n            <p>State information about the operation step.</p>\n         ',
  })
  .meta({ ref: 'ClusterOperationStepInfo' })

export type ClusterOperationStepInfo = z.infer<typeof ClusterOperationStepInfoSchema>

export const ClusterOperationStepSchema = z
  .object({
    StepInfo: z
      .intersection(
        ClusterOperationStepInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about the step and its status.</p>\n         ',
          }),
      )
      .exactOptional(),
    StepName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>The name of the step.</p>\n         ' }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>Step taken during a cluster operation.</p>\n         ' })
  .meta({ ref: 'ClusterOperationStep' })

export type ClusterOperationStep = z.infer<typeof ClusterOperationStepSchema>

export const ListOfClusterOperationStepSchema = z
  .array(ClusterOperationStepSchema)
  .meta({ ref: '__listOfClusterOperationStep' })

export type ListOfClusterOperationStep = z.infer<typeof ListOfClusterOperationStepSchema>

export const BrokerEBSVolumeInfoSchema = z
  .object({
    KafkaBrokerNodeId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: '\n            <p>The ID of the broker to update.</p>\n         ' }),
    ),
    ProvisionedThroughput: z
      .intersection(
        ProvisionedThroughputSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>EBS volume provisioned throughput information.</p>\n         ',
          }),
      )
      .exactOptional(),
    VolumeSizeGB: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: '\n            <p>Size of the EBS volume to update.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Specifies the EBS volume upgrade information. The broker identifier must be set to the keyword ALL. This means the changes apply to all the brokers in the cluster.</p>\n         ',
  })
  .meta({ ref: 'BrokerEBSVolumeInfo' })

export type BrokerEBSVolumeInfo = z.infer<typeof BrokerEBSVolumeInfoSchema>

export const ListOfBrokerEBSVolumeInfoSchema = z
  .array(BrokerEBSVolumeInfoSchema)
  .meta({ ref: '__listOfBrokerEBSVolumeInfo' })

export type ListOfBrokerEBSVolumeInfo = z.infer<typeof ListOfBrokerEBSVolumeInfoSchema>

export const MutableClusterInfoSchema = z
  .object({
    BrokerEBSVolumeInfo: z
      .intersection(
        ListOfBrokerEBSVolumeInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Specifies the size of the EBS volume and the ID of the associated broker.</p>\n         ',
          }),
      )
      .exactOptional(),
    ConfigurationInfo: z
      .intersection(
        ConfigurationInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about the changes in the configuration of the brokers.</p>\n         ',
          }),
      )
      .exactOptional(),
    NumberOfBrokerNodes: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    EnhancedMonitoring: z
      .intersection(
        EnhancedMonitoringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Specifies which Apache Kafka metrics Amazon MSK gathers and sends to Amazon CloudWatch for this cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    OpenMonitoring: z
      .intersection(
        OpenMonitoringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The settings for open monitoring.</p>\n         ',
          }),
      )
      .exactOptional(),
    KafkaVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: '\n            <p>The Apache Kafka version.</p>\n            ' }),
      )
      .exactOptional(),
    LoggingInfo: z
      .intersection(
        LoggingInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>You can configure your MSK cluster to send broker logs to different destination types. This is a container for the configuration details related to broker logs.</p>\n            ',
          }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        StringMin5Max32Schema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about the Amazon MSK broker type.</p>\n            ',
          }),
      )
      .exactOptional(),
    ClientAuthentication: z
      .intersection(
        ClientAuthenticationSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all client authentication information.</p>\n         ',
          }),
      )
      .exactOptional(),
    EncryptionInfo: z
      .intersection(
        EncryptionInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all encryption-related information.</p>\n         ',
          }),
      )
      .exactOptional(),
    ConnectivityInfo: z
      .intersection(
        ConnectivityInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about the broker access configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
    StorageMode: z
      .intersection(
        StorageModeSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Information about cluster attributes that can be updated via update APIs.</p>\n         ',
  })
  .meta({ ref: 'MutableClusterInfo' })

export type MutableClusterInfo = z.infer<typeof MutableClusterInfoSchema>

export const UserIdentityTypeSchema = z
  .enum(['AWSACCOUNT', 'AWSSERVICE'])
  .meta({
    description:
      '\n            <p>The identity type of the requester that calls the API operation.</p>\n         ',
  })
  .meta({ ref: 'UserIdentityType' })

export type UserIdentityType = z.infer<typeof UserIdentityTypeSchema>

export const UserIdentitySchema = z
  .object({
    Type: z
      .intersection(
        UserIdentityTypeSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The identity type of the requester that calls the API operation.</p>\n         ',
          }),
      )
      .exactOptional(),
    PrincipalId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>A unique identifier for the requester that calls the API operation.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Description of the requester that calls the API operation.</p>\n         ',
  })
  .meta({ ref: 'UserIdentity' })

export type UserIdentity = z.infer<typeof UserIdentitySchema>

export const VpcConnectionInfoSchema = z
  .object({
    VpcConnectionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the VPC connection.</p>\n         ',
          }),
      )
      .exactOptional(),
    Owner: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The owner of the VPC Connection.</p>\n         ',
          }),
      )
      .exactOptional(),
    UserIdentity: z
      .intersection(
        UserIdentitySchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Description of the requester that calls the API operation.</p>\n         ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The time when Amazon MSK creates the VPC Connnection.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>Description of the VPC connection.</p>\n         ' })
  .meta({ ref: 'VpcConnectionInfo' })

export type VpcConnectionInfo = z.infer<typeof VpcConnectionInfoSchema>

export const ClusterOperationInfoSchema = z
  .object({
    ClientRequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The ID of the API request that triggered this operation.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>ARN of the cluster.</p>\n         ' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description: '\n            <p>The time that the operation was created.</p>\n         ',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The time at which the operation finished.</p>\n         ',
          }),
      )
      .exactOptional(),
    ErrorInfo: z
      .intersection(
        ErrorInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Describes the error if the operation fails.</p>\n         ',
          }),
      )
      .exactOptional(),
    OperationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: '\n            <p>ARN of the cluster operation.</p>\n         ' }),
      )
      .exactOptional(),
    OperationState: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: '\n            <p>State of the cluster operation.</p>\n         ' }),
      )
      .exactOptional(),
    OperationSteps: z
      .intersection(
        ListOfClusterOperationStepSchema,
        z
          .any()
          .meta({
            description: '\n            <p>Steps completed during the operation.</p>\n         ',
          }),
      )
      .exactOptional(),
    OperationType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: '\n            <p>Type of the cluster operation.</p>\n         ' }),
      )
      .exactOptional(),
    SourceClusterInfo: z
      .intersection(
        MutableClusterInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about cluster attributes before a cluster is updated.</p>\n         ',
          }),
      )
      .exactOptional(),
    TargetClusterInfo: z
      .intersection(
        MutableClusterInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about cluster attributes after a cluster is updated.</p>\n         ',
          }),
      )
      .exactOptional(),
    VpcConnectionInfo: z
      .intersection(
        VpcConnectionInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Description of the VPC connection for CreateVpcConnection and DeleteVpcConnection operations.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: '\n            <p>Returns information about a cluster operation.</p>\n         ',
  })
  .meta({ ref: 'ClusterOperationInfo' })

export type ClusterOperationInfo = z.infer<typeof ClusterOperationInfoSchema>

export const DescribeClusterOperationResponseSchema = z
  .object({
    ClusterOperationInfo: z
      .intersection(
        ClusterOperationInfoSchema,
        z
          .any()
          .meta({ description: '\n            <p>Cluster operation information</p>\n         ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeClusterOperationResponse' })

export type DescribeClusterOperationResponse = z.infer<
  typeof DescribeClusterOperationResponseSchema
>

export const ClusterOperationV2ProvisionedSchema = z
  .object({
    OperationSteps: z
      .intersection(
        ListOfClusterOperationStepSchema,
        z.any().meta({ description: '\n            <p>Steps completed during the operation.</p>' }),
      )
      .exactOptional(),
    SourceClusterInfo: z
      .intersection(
        MutableClusterInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about cluster attributes before a cluster is updated.</p>',
          }),
      )
      .exactOptional(),
    TargetClusterInfo: z
      .intersection(
        MutableClusterInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about cluster attributes after a cluster is updated.</p>',
          }),
      )
      .exactOptional(),
    VpcConnectionInfo: z
      .intersection(
        VpcConnectionInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Description of the VPC connection for CreateVpcConnection and DeleteVpcConnection operations.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: '\n            <p>Returns information about a provisioned cluster operation.</p>',
  })
  .meta({ ref: 'ClusterOperationV2Provisioned' })

export type ClusterOperationV2Provisioned = z.infer<typeof ClusterOperationV2ProvisionedSchema>

export const VpcConnectionInfoServerlessSchema = z
  .object({
    CreationTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The time when Amazon MSK creates the VPC Connnection.</p>',
          }),
      )
      .exactOptional(),
    Owner: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>The owner of the VPC Connection.</p>' }),
      )
      .exactOptional(),
    UserIdentity: z
      .intersection(
        UserIdentitySchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Description of the requester that calls the API operation.</p>',
          }),
      )
      .exactOptional(),
    VpcConnectionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the VPC connection.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Description of the VPC connection.' })
  .meta({ ref: 'VpcConnectionInfoServerless' })

export type VpcConnectionInfoServerless = z.infer<typeof VpcConnectionInfoServerlessSchema>

export const ClusterOperationV2ServerlessSchema = z
  .object({
    VpcConnectionInfo: z
      .intersection(
        VpcConnectionInfoServerlessSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Description of the VPC connection for CreateVpcConnection and DeleteVpcConnection operations.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: '\n            <p>Returns information about a serverless cluster operation.</p>',
  })
  .meta({ ref: 'ClusterOperationV2Serverless' })

export type ClusterOperationV2Serverless = z.infer<typeof ClusterOperationV2ServerlessSchema>

export const ClusterOperationV2Schema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>ARN of the cluster.</p>' }),
      )
      .exactOptional(),
    ClusterType: z
      .intersection(
        ClusterTypeSchema,
        z.any().meta({ description: '\n            <p>Type of the backend cluster.</p>' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({ description: '\n            <p>The time at which operation was started.</p>' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({ description: '\n            <p>The time at which the operation finished.</p>' }),
      )
      .exactOptional(),
    ErrorInfo: z
      .intersection(
        ErrorInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>If cluster operation failed from an error, it describes the error.</p>',
          }),
      )
      .exactOptional(),
    OperationArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>ARN of the cluster operation.</p>' }),
      )
      .exactOptional(),
    OperationState: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>State of the cluster operation.</p>' }),
      )
      .exactOptional(),
    OperationType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>Type of the cluster operation.</p>' }),
      )
      .exactOptional(),
    Provisioned: z
      .intersection(
        ClusterOperationV2ProvisionedSchema,
        z.any().meta({ description: '\n            <p>Properties of a provisioned cluster.</p>' }),
      )
      .exactOptional(),
    Serverless: z
      .intersection(
        ClusterOperationV2ServerlessSchema,
        z.any().meta({ description: '\n            <p>Properties of a serverless cluster.</p>' }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>Returns information about a cluster operation.</p>' })
  .meta({ ref: 'ClusterOperationV2' })

export type ClusterOperationV2 = z.infer<typeof ClusterOperationV2Schema>

export const DescribeClusterOperationV2ResponseSchema = z
  .object({
    ClusterOperationInfo: z
      .intersection(
        ClusterOperationV2Schema,
        z.any().meta({ description: '\n            <p>Cluster operation information</p>' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeClusterOperationV2Response' })

export type DescribeClusterOperationV2Response = z.infer<
  typeof DescribeClusterOperationV2ResponseSchema
>

export const DescribeConfigurationResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The time when the configuration was created.</p>\n         ',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The description of the configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
    KafkaVersions: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
    LatestRevision: z
      .intersection(
        ConfigurationRevisionSchema,
        z
          .any()
          .meta({
            description: '\n            <p>Latest revision of the configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: '\n            <p>The name of the configuration.</p>\n         ' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ConfigurationStateSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeConfigurationResponse' })

export type DescribeConfigurationResponse = z.infer<typeof DescribeConfigurationResponseSchema>

export const BlobSchema = z.string().meta({ ref: '__blob' })

export type Blob = z.infer<typeof BlobSchema>

export const DescribeConfigurationRevisionResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The time when the configuration was created.</p>\n         ',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The description of the configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
    Revision: z
      .intersection(
        LongSchema,
        z.any().meta({ description: '\n            <p>The revision number.</p>\n         ' }),
      )
      .exactOptional(),
    ServerProperties: z
      .intersection(
        BlobSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeConfigurationRevisionResponse' })

export type DescribeConfigurationRevisionResponse = z.infer<
  typeof DescribeConfigurationRevisionResponseSchema
>

export const DescribeVpcConnectionResponseSchema = z
  .object({
    VpcConnectionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies a MSK VPC connection.</p>\n   ',
          }),
      )
      .exactOptional(),
    TargetClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies an MSK cluster.</p>\n   ',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        VpcConnectionStateSchema,
        z.any().meta({ description: '\n            <p>The state of VPC connection.</p>\n   ' }),
      )
      .exactOptional(),
    Authentication: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The authentication type of VPC connection.</p>\n   ',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: '\n            <p>The VPC Id for the VPC connection.</p>\n   ' }),
      )
      .exactOptional(),
    Subnets: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The list of subnets for the VPC connection.</p>\n   ',
          }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The list of security groups for the VPC connection.</p>\n   ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description: '\n            <p>The creation time of the VPC connection.</p>\n   ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>A map of tags for the VPC connection.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeVpcConnectionResponse' })

export type DescribeVpcConnectionResponse = z.infer<typeof DescribeVpcConnectionResponseSchema>

export const BatchDisassociateScramSecretResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    UnprocessedScramSecrets: z
      .intersection(
        ListOfUnprocessedScramSecretSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>List of errors when disassociating secrets to cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchDisassociateScramSecretResponse' })

export type BatchDisassociateScramSecretResponse = z.infer<
  typeof BatchDisassociateScramSecretResponseSchema
>

export const GetBootstrapBrokersResponseSchema = z
  .object({
    BootstrapBrokerString: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>A string containing one or more hostname:port pairs.</p>\n         ',
          }),
      )
      .exactOptional(),
    BootstrapBrokerStringTls: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>A string containing one or more DNS names (or IP) and TLS port pairs.</p>\n         ',
          }),
      )
      .exactOptional(),
    BootstrapBrokerStringSaslScram: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>A string containing one or more DNS names (or IP) and Sasl Scram port pairs.</p>\n         ',
          }),
      )
      .exactOptional(),
    BootstrapBrokerStringSaslIam: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>A string that contains one or more DNS names (or IP addresses) and SASL IAM port pairs.</p>\n         ',
          }),
      )
      .exactOptional(),
    BootstrapBrokerStringPublicTls: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>A string containing one or more DNS names (or IP) and TLS port pairs.</p>\n         ',
          }),
      )
      .exactOptional(),
    BootstrapBrokerStringPublicSaslScram: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>A string containing one or more DNS names (or IP) and Sasl Scram port pairs.</p>\n         ',
          }),
      )
      .exactOptional(),
    BootstrapBrokerStringPublicSaslIam: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>A string that contains one or more DNS names (or IP addresses) and SASL IAM port pairs.</p>\n         ',
          }),
      )
      .exactOptional(),
    BootstrapBrokerStringVpcConnectivityTls: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>A string containing one or more DNS names (or IP) and TLS port pairs for VPC connectivity.</p>\n         ',
          }),
      )
      .exactOptional(),
    BootstrapBrokerStringVpcConnectivitySaslScram: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>A string containing one or more DNS names (or IP) and SASL/SCRAM port pairs for VPC connectivity.</p>\n         ',
          }),
      )
      .exactOptional(),
    BootstrapBrokerStringVpcConnectivitySaslIam: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>A string containing one or more DNS names (or IP) and SASL/IAM port pairs for VPC connectivity.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetBootstrapBrokersResponse' })

export type GetBootstrapBrokersResponse = z.infer<typeof GetBootstrapBrokersResponseSchema>

export const CompatibleKafkaVersionSchema = z
  .object({
    SourceVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: '\n            <p>An Apache Kafka version.</p>\n            ' }),
      )
      .exactOptional(),
    TargetVersions: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>A list of Apache Kafka versions.</p>\n            ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Contains source Apache Kafka versions and compatible target Apache Kafka versions.</p>\n        ',
  })
  .meta({ ref: 'CompatibleKafkaVersion' })

export type CompatibleKafkaVersion = z.infer<typeof CompatibleKafkaVersionSchema>

export const ListOfCompatibleKafkaVersionSchema = z
  .array(CompatibleKafkaVersionSchema)
  .meta({ ref: '__listOfCompatibleKafkaVersion' })

export type ListOfCompatibleKafkaVersion = z.infer<typeof ListOfCompatibleKafkaVersionSchema>

export const GetCompatibleKafkaVersionsResponseSchema = z
  .object({
    CompatibleKafkaVersions: z
      .intersection(
        ListOfCompatibleKafkaVersionSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>A list of CompatibleKafkaVersion objects.</p>\n            ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCompatibleKafkaVersionsResponse' })

export type GetCompatibleKafkaVersionsResponse = z.infer<
  typeof GetCompatibleKafkaVersionsResponseSchema
>

export const GetClusterPolicyResponseSchema = z
  .object({
    CurrentVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The version of cluster policy.</p>\n            ',
          }),
      )
      .exactOptional(),
    Policy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>The cluster policy.</p>\n            ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetClusterPolicyResponse' })

export type GetClusterPolicyResponse = z.infer<typeof GetClusterPolicyResponseSchema>

export const ListOfClusterOperationInfoSchema = z
  .array(ClusterOperationInfoSchema)
  .meta({ ref: '__listOfClusterOperationInfo' })

export type ListOfClusterOperationInfo = z.infer<typeof ListOfClusterOperationInfoSchema>

export const ListClusterOperationsResponseSchema = z
  .object({
    ClusterOperationInfoList: z
      .intersection(
        ListOfClusterOperationInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>An array of cluster operation information objects.</p>\n         ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>If the response of ListClusterOperations is truncated, it returns a NextToken in the response. This Nexttoken should be sent in the subsequent request to ListClusterOperations.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListClusterOperationsResponse' })

export type ListClusterOperationsResponse = z.infer<typeof ListClusterOperationsResponseSchema>

export const ClusterOperationV2SummarySchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>ARN of the cluster.</p>' }),
      )
      .exactOptional(),
    ClusterType: z
      .intersection(
        ClusterTypeSchema,
        z.any().meta({ description: '\n            <p>Type of the backend cluster.</p>' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({ description: '\n            <p>The time at which operation was started.</p>' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({ description: '\n            <p>The time at which the operation finished.</p>' }),
      )
      .exactOptional(),
    OperationArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>ARN of the cluster operation.</p>' }),
      )
      .exactOptional(),
    OperationState: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>State of the cluster operation.</p>' }),
      )
      .exactOptional(),
    OperationType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>Type of the cluster operation.</p>' }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>Returns information about a cluster operation.</p>' })
  .meta({ ref: 'ClusterOperationV2Summary' })

export type ClusterOperationV2Summary = z.infer<typeof ClusterOperationV2SummarySchema>

export const ListOfClusterOperationV2SummarySchema = z
  .array(ClusterOperationV2SummarySchema)
  .meta({ ref: '__listOfClusterOperationV2Summary' })

export type ListOfClusterOperationV2Summary = z.infer<typeof ListOfClusterOperationV2SummarySchema>

export const ListClusterOperationsV2ResponseSchema = z
  .object({
    ClusterOperationInfoList: z
      .intersection(
        ListOfClusterOperationV2SummarySchema,
        z
          .any()
          .meta({
            description: '\n            <p>An array of cluster operation information objects.</p>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>If the response of ListClusterOperationsV2 is truncated, it returns a NextToken in the response. This NextToken should be sent in the subsequent request to ListClusterOperationsV2.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListClusterOperationsV2Response' })

export type ListClusterOperationsV2Response = z.infer<typeof ListClusterOperationsV2ResponseSchema>

export const ListOfClusterInfoSchema = z
  .array(ClusterInfoSchema)
  .meta({ ref: '__listOfClusterInfo' })

export type ListOfClusterInfo = z.infer<typeof ListOfClusterInfoSchema>

export const ListClustersResponseSchema = z
  .object({
    ClusterInfoList: z
      .intersection(
        ListOfClusterInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information on each of the MSK clusters in the response.</p>\n         ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The paginated results marker. When the result of a ListClusters operation is truncated, the call returns NextToken in the response. \n               To get another batch of clusters, provide this token in your next request.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListClustersResponse' })

export type ListClustersResponse = z.infer<typeof ListClustersResponseSchema>

export const ListOfClusterSchema = z.array(ClusterSchema).meta({ ref: '__listOfCluster' })

export type ListOfCluster = z.infer<typeof ListOfClusterSchema>

export const ListClustersV2ResponseSchema = z
  .object({
    ClusterInfoList: z
      .intersection(
        ListOfClusterSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information on each of the MSK clusters in the response.</p>\n         ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The paginated results marker. When the result of a ListClusters operation is truncated, the call returns NextToken in the response. \n               To get another batch of clusters, provide this token in your next request.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListClustersV2Response' })

export type ListClustersV2Response = z.infer<typeof ListClustersV2ResponseSchema>

export const ListOfConfigurationRevisionSchema = z
  .array(ConfigurationRevisionSchema)
  .meta({ ref: '__listOfConfigurationRevision' })

export type ListOfConfigurationRevision = z.infer<typeof ListOfConfigurationRevisionSchema>

export const ListConfigurationRevisionsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>Paginated results marker.</p>\n         ' }),
      )
      .exactOptional(),
    Revisions: z
      .intersection(
        ListOfConfigurationRevisionSchema,
        z
          .any()
          .meta({
            description: '\n            <p>List of ConfigurationRevision objects.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListConfigurationRevisionsResponse' })

export type ListConfigurationRevisionsResponse = z.infer<
  typeof ListConfigurationRevisionsResponseSchema
>

export const ConfigurationSchema = z
  .object({
    Arn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
        }),
    ),
    CreationTime: z.intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The time when the configuration was created.</p>\n         ',
        }),
    ),
    Description: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: '\n            <p>The description of the configuration.</p>\n         ',
        }),
    ),
    KafkaVersions: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>An array of the versions of Apache Kafka with which you can use this MSK configuration. You can use this configuration for an MSK cluster only if the Apache Kafka version specified for the cluster appears in this array.</p>\n         ',
        }),
    ),
    LatestRevision: z.intersection(
      ConfigurationRevisionSchema,
      z
        .any()
        .meta({
          description: '\n            <p>Latest revision of the configuration.</p>\n         ',
        }),
    ),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: '\n            <p>The name of the configuration.</p>\n         ' }),
    ),
    State: z.intersection(
      ConfigurationStateSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
        }),
    ),
  })
  .meta({ description: '\n            <p>Represents an MSK Configuration.</p>\n         ' })
  .meta({ ref: 'Configuration' })

export type Configuration = z.infer<typeof ConfigurationSchema>

export const ListOfConfigurationSchema = z
  .array(ConfigurationSchema)
  .meta({ ref: '__listOfConfiguration' })

export type ListOfConfiguration = z.infer<typeof ListOfConfigurationSchema>

export const ListConfigurationsResponseSchema = z
  .object({
    Configurations: z
      .intersection(
        ListOfConfigurationSchema,
        z
          .any()
          .meta({ description: '\n            <p>An array of MSK configurations.</p>\n         ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The paginated results marker. When the result of a ListConfigurations operation is truncated, the call returns NextToken in the response. \n               To get another batch of configurations, provide this token in your next request.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListConfigurationsResponse' })

export type ListConfigurationsResponse = z.infer<typeof ListConfigurationsResponseSchema>

export const KafkaVersionStatusSchema = z
  .enum(['ACTIVE', 'DEPRECATED'])
  .meta({ ref: 'KafkaVersionStatus' })

export type KafkaVersionStatus = z.infer<typeof KafkaVersionStatusSchema>

export const KafkaVersionSchema = z
  .object({
    Version: z.intersection(StringSchema, z.any()).exactOptional(),
    Status: z.intersection(KafkaVersionStatusSchema, z.any()).exactOptional(),
  })
  .meta({ ref: 'KafkaVersion' })

export type KafkaVersion = z.infer<typeof KafkaVersionSchema>

export const ListOfKafkaVersionSchema = z
  .array(KafkaVersionSchema)
  .meta({ ref: '__listOfKafkaVersion' })

export type ListOfKafkaVersion = z.infer<typeof ListOfKafkaVersionSchema>

export const ListKafkaVersionsResponseSchema = z
  .object({
    KafkaVersions: z.intersection(ListOfKafkaVersionSchema, z.any()).exactOptional(),
    NextToken: z.intersection(StringSchema, z.any()).exactOptional(),
  })
  .meta({ ref: 'ListKafkaVersionsResponse' })

export type ListKafkaVersionsResponse = z.infer<typeof ListKafkaVersionsResponseSchema>

export const DoubleSchema = z.number().meta({ ref: '__double' })

export type Double = z.infer<typeof DoubleSchema>

export const BrokerNodeInfoSchema = z
  .object({
    AttachedENIId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The attached elastic network interface of the broker.</p>\n         ',
          }),
      )
      .exactOptional(),
    BrokerId: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: '\n            <p>The ID of the broker.</p>\n         ' }),
      )
      .exactOptional(),
    ClientSubnet: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The client subnet to which this broker node belongs.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClientVpcIpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The virtual private cloud (VPC) of the client.</p>\n         ',
          }),
      )
      .exactOptional(),
    CurrentBrokerSoftwareInfo: z
      .intersection(
        BrokerSoftwareInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about the version of software currently deployed on the Apache Kafka brokers in the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    Endpoints: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>Endpoints for accessing the broker.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>BrokerNodeInfo</p>\n         ' })
  .meta({ ref: 'BrokerNodeInfo' })

export type BrokerNodeInfo = z.infer<typeof BrokerNodeInfoSchema>

export const NodeTypeSchema = z
  .literal('BROKER')
  .meta({ description: '\n            <p>The broker or Zookeeper node.</p>\n         ' })
  .meta({ ref: 'NodeType' })

export type NodeType = z.infer<typeof NodeTypeSchema>

export const ZookeeperNodeInfoSchema = z
  .object({
    AttachedENIId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The attached elastic network interface of the broker.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClientVpcIpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The virtual private cloud (VPC) IP address of the client.</p>\n         ',
          }),
      )
      .exactOptional(),
    Endpoints: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>Endpoints for accessing the ZooKeeper.</p>\n         ',
          }),
      )
      .exactOptional(),
    ZookeeperId: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The role-specific ID for Zookeeper.</p>\n         ',
          }),
      )
      .exactOptional(),
    ZookeeperVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>The version of Zookeeper.</p>\n         ' }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>Zookeeper node information.</p>\n         ' })
  .meta({ ref: 'ZookeeperNodeInfo' })

export type ZookeeperNodeInfo = z.infer<typeof ZookeeperNodeInfoSchema>

export const NodeInfoSchema = z
  .object({
    AddedToClusterTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>The start time.</p>\n         ' }),
      )
      .exactOptional(),
    BrokerNodeInfo: z
      .intersection(
        BrokerNodeInfoSchema,
        z.any().meta({ description: '\n            <p>The broker node info.</p>\n         ' }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>The instance type.</p>\n         ' }),
      )
      .exactOptional(),
    NodeARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the node.</p>\n         ',
          }),
      )
      .exactOptional(),
    NodeType: z
      .intersection(
        NodeTypeSchema,
        z.any().meta({ description: '\n            <p>The node type.</p>\n         ' }),
      )
      .exactOptional(),
    ZookeeperNodeInfo: z
      .intersection(
        ZookeeperNodeInfoSchema,
        z.any().meta({ description: '\n            <p>The ZookeeperNodeInfo.</p>\n         ' }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>The node information object.</p>\n         ' })
  .meta({ ref: 'NodeInfo' })

export type NodeInfo = z.infer<typeof NodeInfoSchema>

export const ListOfNodeInfoSchema = z.array(NodeInfoSchema).meta({ ref: '__listOfNodeInfo' })

export type ListOfNodeInfo = z.infer<typeof ListOfNodeInfoSchema>

export const ListNodesResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The paginated results marker. When the result of a ListNodes operation is truncated, the call returns NextToken in the response. \n               To get another batch of nodes, provide this token in your next request.</p>\n         ',
          }),
      )
      .exactOptional(),
    NodeInfoList: z
      .intersection(
        ListOfNodeInfoSchema,
        z
          .any()
          .meta({
            description: '\n            <p>List containing a NodeInfo object.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListNodesResponse' })

export type ListNodesResponse = z.infer<typeof ListNodesResponseSchema>

export const ListScramSecretsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>Paginated results marker.</p>\n         ' }),
      )
      .exactOptional(),
    SecretArnList: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The list of scram secrets associated with the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListScramSecretsResponse' })

export type ListScramSecretsResponse = z.infer<typeof ListScramSecretsResponseSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The key-value pair for the resource tag.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ClientVpcConnectionSchema = z
  .object({
    Authentication: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about the auth scheme of Vpc Connection.</p>\n         ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description: '\n            <p>Creation time of the Vpc Connection.</p>\n         ',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        VpcConnectionStateSchema,
        z
          .any()
          .meta({ description: '\n            <p>State of the Vpc Connection.</p>\n         ' }),
      )
      .exactOptional(),
    VpcConnectionArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The ARN that identifies the Vpc Connection.</p>\n         ',
        }),
    ),
    Owner: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The Owner of the Vpc Connection.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>The client VPC connection object.</p>\n         ' })
  .meta({ ref: 'ClientVpcConnection' })

export type ClientVpcConnection = z.infer<typeof ClientVpcConnectionSchema>

export const ListOfClientVpcConnectionSchema = z
  .array(ClientVpcConnectionSchema)
  .meta({ ref: '__listOfClientVpcConnection' })

export type ListOfClientVpcConnection = z.infer<typeof ListOfClientVpcConnectionSchema>

export const ListClientVpcConnectionsResponseSchema = z
  .object({
    ClientVpcConnections: z
      .intersection(
        ListOfClientVpcConnectionSchema,
        z
          .any()
          .meta({ description: '\n            <p>List of client VPC connections.</p>\n         ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The paginated results marker. When the result of a ListClientVpcConnections operation is truncated, the call returns NextToken in the response. \n               To get another batch of configurations, provide this token in your next request.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListClientVpcConnectionsResponse' })

export type ListClientVpcConnectionsResponse = z.infer<
  typeof ListClientVpcConnectionsResponseSchema
>

export const VpcConnectionSchema = z
  .object({
    VpcConnectionArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The ARN that identifies the Vpc Connection.</p>\n         ',
        }),
    ),
    TargetClusterArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The ARN that identifies the Cluster which the Vpc Connection belongs to.</p>\n         ',
        }),
    ),
    CreationTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description: '\n            <p>Creation time of the Vpc Connection.</p>\n         ',
          }),
      )
      .exactOptional(),
    Authentication: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about the auth scheme of Vpc Connection.</p>\n         ',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The vpcId that belongs to the Vpc Connection.</p>\n         ',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        VpcConnectionStateSchema,
        z
          .any()
          .meta({ description: '\n            <p>State of the Vpc Connection.</p>\n         ' }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>The VPC connection object.</p>\n         ' })
  .meta({ ref: 'VpcConnection' })

export type VpcConnection = z.infer<typeof VpcConnectionSchema>

export const ListOfVpcConnectionSchema = z
  .array(VpcConnectionSchema)
  .meta({ ref: '__listOfVpcConnection' })

export type ListOfVpcConnection = z.infer<typeof ListOfVpcConnectionSchema>

export const ListVpcConnectionsResponseSchema = z
  .object({
    VpcConnections: z
      .intersection(
        ListOfVpcConnectionSchema,
        z.any().meta({ description: '\n            <p>List of VPC connections.</p>\n         ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The paginated results marker. When the result of a ListClientVpcConnections operation is truncated, the call returns NextToken in the response. \n               To get another batch of configurations, provide this token in your next request.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListVpcConnectionsResponse' })

export type ListVpcConnectionsResponse = z.infer<typeof ListVpcConnectionsResponseSchema>

export const RejectClientVpcConnectionResponseSchema = z
  .object({})
  .meta({ ref: 'RejectClientVpcConnectionResponse' })

export type RejectClientVpcConnectionResponse = z.infer<
  typeof RejectClientVpcConnectionResponseSchema
>

export const PutClusterPolicyResponseSchema = z
  .object({
    CurrentVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>The policy version.</p>\n         ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutClusterPolicyResponse' })

export type PutClusterPolicyResponse = z.infer<typeof PutClusterPolicyResponseSchema>

export const RebootBrokerResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterOperationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RebootBrokerResponse' })

export type RebootBrokerResponse = z.infer<typeof RebootBrokerResponseSchema>

export const UpdateBrokerCountResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterOperationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateBrokerCountResponse' })

export type UpdateBrokerCountResponse = z.infer<typeof UpdateBrokerCountResponseSchema>

export const UpdateBrokerTypeResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterOperationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateBrokerTypeResponse' })

export type UpdateBrokerTypeResponse = z.infer<typeof UpdateBrokerTypeResponseSchema>

export const UpdateBrokerStorageResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterOperationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateBrokerStorageResponse' })

export type UpdateBrokerStorageResponse = z.infer<typeof UpdateBrokerStorageResponseSchema>

export const UpdateConfigurationResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
    LatestRevision: z
      .intersection(
        ConfigurationRevisionSchema,
        z
          .any()
          .meta({
            description: '\n            <p>Latest revision of the configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateConfigurationResponse' })

export type UpdateConfigurationResponse = z.infer<typeof UpdateConfigurationResponseSchema>

export const UpdateConnectivityResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterOperationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateConnectivityResponse' })

export type UpdateConnectivityResponse = z.infer<typeof UpdateConnectivityResponseSchema>

export const UpdateClusterConfigurationResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterOperationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateClusterConfigurationResponse' })

export type UpdateClusterConfigurationResponse = z.infer<
  typeof UpdateClusterConfigurationResponseSchema
>

export const UpdateClusterKafkaVersionResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n            ',
          }),
      )
      .exactOptional(),
    ClusterOperationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n            ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateClusterKafkaVersionResponse' })

export type UpdateClusterKafkaVersionResponse = z.infer<
  typeof UpdateClusterKafkaVersionResponseSchema
>

export const UpdateMonitoringResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterOperationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateMonitoringResponse' })

export type UpdateMonitoringResponse = z.infer<typeof UpdateMonitoringResponseSchema>

export const UpdateSecurityResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterOperationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSecurityResponse' })

export type UpdateSecurityResponse = z.infer<typeof UpdateSecurityResponseSchema>

export const UpdateStorageResponseSchema = z
  .object({
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterOperationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateStorageResponse' })

export type UpdateStorageResponse = z.infer<typeof UpdateStorageResponseSchema>

export const BatchAssociateScramSecretRequestSchema = z
  .object({
    SecretArnList: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description: '\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         ',
        }),
    ),
  })
  .meta({
    description: '\n            <p>Associates sasl scram secrets to cluster.</p>\n         ',
  })
  .meta({ ref: 'BatchAssociateScramSecretRequest' })

export type BatchAssociateScramSecretRequest = z.infer<
  typeof BatchAssociateScramSecretRequestSchema
>

export const ProvisionedRequestSchema = z
  .object({
    BrokerNodeGroupInfo: z.intersection(
      BrokerNodeGroupInfoSchema,
      z
        .any()
        .meta({ description: '\n            <p>Information about the brokers.</p>\n         ' }),
    ),
    ClientAuthentication: z
      .intersection(
        ClientAuthenticationSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all client authentication information.</p>\n         ',
          }),
      )
      .exactOptional(),
    ConfigurationInfo: z
      .intersection(
        ConfigurationInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Represents the configuration that you want Amazon MSK to use for the brokers in a cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    EncryptionInfo: z
      .intersection(
        EncryptionInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all encryption-related information.</p>\n         ',
          }),
      )
      .exactOptional(),
    EnhancedMonitoring: z
      .intersection(
        EnhancedMonitoringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
          }),
      )
      .exactOptional(),
    OpenMonitoring: z
      .intersection(
        OpenMonitoringInfoSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The settings for open monitoring.</p>\n         ',
          }),
      )
      .exactOptional(),
    KafkaVersion: z.intersection(
      StringMin1Max128Schema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The Apache Kafka version that you want for the cluster.</p>\n         ',
        }),
    ),
    LoggingInfo: z
      .intersection(
        LoggingInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Log delivery information for the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    NumberOfBrokerNodes: z.intersection(
      IntegerMin1Max15Schema,
      z
        .any()
        .meta({
          description: '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
        }),
    ),
    StorageMode: z
      .intersection(
        StorageModeSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>Provisioned cluster request.</p>\n         ' })
  .meta({ ref: 'ProvisionedRequest' })

export type ProvisionedRequest = z.infer<typeof ProvisionedRequestSchema>

export const ServerlessRequestSchema = z
  .object({
    VpcConfigs: z.intersection(
      ListOfVpcConfigSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
        }),
    ),
    ClientAuthentication: z
      .intersection(
        ServerlessClientAuthenticationSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all client authentication information.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '\n            <p>Serverless cluster request.</p>\n         ' })
  .meta({ ref: 'ServerlessRequest' })

export type ServerlessRequest = z.infer<typeof ServerlessRequestSchema>

export const StringMin1Max64Schema = z.string().min(1).max(64).meta({ ref: '__stringMin1Max64' })

export type StringMin1Max64 = z.infer<typeof StringMin1Max64Schema>

export const CreateClusterV2RequestSchema = z
  .object({
    ClusterName: z.intersection(
      StringMin1Max64Schema,
      z.any().meta({ description: '\n            <p>The name of the cluster.</p>\n         ' }),
    ),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>A map of tags that you want the cluster to have.</p>\n         ',
          }),
      )
      .exactOptional(),
    Provisioned: z
      .intersection(
        ProvisionedRequestSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about the provisioned cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    Serverless: z
      .intersection(
        ServerlessRequestSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Information about the serverless cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateClusterV2Request' })

export type CreateClusterV2Request = z.infer<typeof CreateClusterV2RequestSchema>

export const CreateClusterRequestSchema = z
  .object({
    BrokerNodeGroupInfo: z.intersection(
      BrokerNodeGroupInfoSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>Information about the broker nodes in the cluster.</p>\n         ',
        }),
    ),
    ClientAuthentication: z
      .intersection(
        ClientAuthenticationSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all client authentication related information.</p>\n         ',
          }),
      )
      .exactOptional(),
    ClusterName: z.intersection(
      StringMin1Max64Schema,
      z.any().meta({ description: '\n            <p>The name of the cluster.</p>\n         ' }),
    ),
    ConfigurationInfo: z
      .intersection(
        ConfigurationInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Represents the configuration that you want MSK to use for the brokers in a cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    EncryptionInfo: z
      .intersection(
        EncryptionInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all encryption-related information.</p>\n         ',
          }),
      )
      .exactOptional(),
    EnhancedMonitoring: z
      .intersection(
        EnhancedMonitoringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
          }),
      )
      .exactOptional(),
    OpenMonitoring: z
      .intersection(
        OpenMonitoringInfoSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The settings for open monitoring.</p>\n         ',
          }),
      )
      .exactOptional(),
    KafkaVersion: z.intersection(
      StringMin1Max128Schema,
      z.any().meta({ description: '\n            <p>The version of Apache Kafka.</p>\n         ' }),
    ),
    LoggingInfo: z.intersection(LoggingInfoSchema, z.any()).exactOptional(),
    NumberOfBrokerNodes: z.intersection(
      IntegerMin1Max15Schema,
      z
        .any()
        .meta({
          description: '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
        }),
    ),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>Create tags when creating the cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    StorageMode: z
      .intersection(
        StorageModeSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateClusterRequest' })

export type CreateClusterRequest = z.infer<typeof CreateClusterRequestSchema>

export const CreateConfigurationRequestSchema = z
  .object({
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The description of the configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
    KafkaVersions: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: '\n            <p>The name of the configuration.</p>\n         ' }),
    ),
    ServerProperties: z.intersection(
      BlobSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
        }),
    ),
  })
  .meta({ ref: 'CreateConfigurationRequest' })

export type CreateConfigurationRequest = z.infer<typeof CreateConfigurationRequestSchema>

export const CreateVpcConnectionRequestSchema = z
  .object({
    TargetClusterArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The cluster Amazon Resource Name (ARN) for the VPC connection.</p>\n         ',
        }),
    ),
    Authentication: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: '\n            <p>The authentication type of VPC connection.</p>\n         ',
        }),
    ),
    VpcId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: '\n            <p>The VPC ID of VPC connection.</p>\n         ' }),
    ),
    ClientSubnets: z.intersection(
      ListOfStringSchema,
      z.any().meta({ description: '\n            <p>The list of client subnets.</p>\n         ' }),
    ),
    SecurityGroups: z.intersection(
      ListOfStringSchema,
      z.any().meta({ description: '\n            <p>The list of security groups.</p>\n         ' }),
    ),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description: '\n            <p>A map of tags for the VPC connection.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateVpcConnectionRequest' })

export type CreateVpcConnectionRequest = z.infer<typeof CreateVpcConnectionRequestSchema>

export const DeleteClusterRequestSchema = z.object({}).meta({ ref: 'DeleteClusterRequest' })

export type DeleteClusterRequest = z.infer<typeof DeleteClusterRequestSchema>

export const DeleteClusterPolicyRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteClusterPolicyRequest' })

export type DeleteClusterPolicyRequest = z.infer<typeof DeleteClusterPolicyRequestSchema>

export const DeleteConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteConfigurationRequest' })

export type DeleteConfigurationRequest = z.infer<typeof DeleteConfigurationRequestSchema>

export const DeleteVpcConnectionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteVpcConnectionRequest' })

export type DeleteVpcConnectionRequest = z.infer<typeof DeleteVpcConnectionRequestSchema>

export const DescribeClusterOperationRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeClusterOperationRequest' })

export type DescribeClusterOperationRequest = z.infer<typeof DescribeClusterOperationRequestSchema>

export const DescribeClusterOperationV2RequestSchema = z
  .object({})
  .meta({ ref: 'DescribeClusterOperationV2Request' })

export type DescribeClusterOperationV2Request = z.infer<
  typeof DescribeClusterOperationV2RequestSchema
>

export const DescribeClusterRequestSchema = z.object({}).meta({ ref: 'DescribeClusterRequest' })

export type DescribeClusterRequest = z.infer<typeof DescribeClusterRequestSchema>

export const DescribeClusterV2RequestSchema = z.object({}).meta({ ref: 'DescribeClusterV2Request' })

export type DescribeClusterV2Request = z.infer<typeof DescribeClusterV2RequestSchema>

export const DescribeConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeConfigurationRequest' })

export type DescribeConfigurationRequest = z.infer<typeof DescribeConfigurationRequestSchema>

export const DescribeConfigurationRevisionRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeConfigurationRevisionRequest' })

export type DescribeConfigurationRevisionRequest = z.infer<
  typeof DescribeConfigurationRevisionRequestSchema
>

export const DescribeVpcConnectionRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeVpcConnectionRequest' })

export type DescribeVpcConnectionRequest = z.infer<typeof DescribeVpcConnectionRequestSchema>

export const BatchDisassociateScramSecretRequestSchema = z
  .object({
    SecretArnList: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description: '\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         ',
        }),
    ),
  })
  .meta({
    description: '\n            <p>Disassociates sasl scram secrets to cluster.</p>\n         ',
  })
  .meta({ ref: 'BatchDisassociateScramSecretRequest' })

export type BatchDisassociateScramSecretRequest = z.infer<
  typeof BatchDisassociateScramSecretRequestSchema
>

export const GetBootstrapBrokersRequestSchema = z
  .object({})
  .meta({ ref: 'GetBootstrapBrokersRequest' })

export type GetBootstrapBrokersRequest = z.infer<typeof GetBootstrapBrokersRequestSchema>

export const GetCompatibleKafkaVersionsRequestSchema = z
  .object({})
  .meta({ ref: 'GetCompatibleKafkaVersionsRequest' })

export type GetCompatibleKafkaVersionsRequest = z.infer<
  typeof GetCompatibleKafkaVersionsRequestSchema
>

export const GetClusterPolicyRequestSchema = z.object({}).meta({ ref: 'GetClusterPolicyRequest' })

export type GetClusterPolicyRequest = z.infer<typeof GetClusterPolicyRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(100).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListClusterOperationsRequestSchema = z
  .object({})
  .meta({ ref: 'ListClusterOperationsRequest' })

export type ListClusterOperationsRequest = z.infer<typeof ListClusterOperationsRequestSchema>

export const ListClusterOperationsV2RequestSchema = z
  .object({})
  .meta({ ref: 'ListClusterOperationsV2Request' })

export type ListClusterOperationsV2Request = z.infer<typeof ListClusterOperationsV2RequestSchema>

export const ListClustersRequestSchema = z.object({}).meta({ ref: 'ListClustersRequest' })

export type ListClustersRequest = z.infer<typeof ListClustersRequestSchema>

export const ListClustersV2RequestSchema = z.object({}).meta({ ref: 'ListClustersV2Request' })

export type ListClustersV2Request = z.infer<typeof ListClustersV2RequestSchema>

export const ListConfigurationRevisionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListConfigurationRevisionsRequest' })

export type ListConfigurationRevisionsRequest = z.infer<
  typeof ListConfigurationRevisionsRequestSchema
>

export const ListConfigurationsRequestSchema = z
  .object({})
  .meta({ ref: 'ListConfigurationsRequest' })

export type ListConfigurationsRequest = z.infer<typeof ListConfigurationsRequestSchema>

export const ListKafkaVersionsRequestSchema = z.object({}).meta({ ref: 'ListKafkaVersionsRequest' })

export type ListKafkaVersionsRequest = z.infer<typeof ListKafkaVersionsRequestSchema>

export const ListNodesRequestSchema = z.object({}).meta({ ref: 'ListNodesRequest' })

export type ListNodesRequest = z.infer<typeof ListNodesRequestSchema>

export const ListScramSecretsRequestSchema = z.object({}).meta({ ref: 'ListScramSecretsRequest' })

export type ListScramSecretsRequest = z.infer<typeof ListScramSecretsRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListClientVpcConnectionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListClientVpcConnectionsRequest' })

export type ListClientVpcConnectionsRequest = z.infer<typeof ListClientVpcConnectionsRequestSchema>

export const ListVpcConnectionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListVpcConnectionsRequest' })

export type ListVpcConnectionsRequest = z.infer<typeof ListVpcConnectionsRequestSchema>

export const RejectClientVpcConnectionRequestSchema = z
  .object({
    VpcConnectionArn: z.intersection(
      StringSchema,
      z.any().meta({ description: '\n            <p>The VPC connection ARN.</p>\n         ' }),
    ),
  })
  .meta({ ref: 'RejectClientVpcConnectionRequest' })

export type RejectClientVpcConnectionRequest = z.infer<
  typeof RejectClientVpcConnectionRequestSchema
>

export const PutClusterPolicyRequestSchema = z
  .object({
    CurrentVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: '\n            <p>The policy version.</p>\n         ' }),
      )
      .exactOptional(),
    Policy: z.intersection(
      StringSchema,
      z.any().meta({ description: '\n            <p>The policy.</p>\n         ' }),
    ),
  })
  .meta({ ref: 'PutClusterPolicyRequest' })

export type PutClusterPolicyRequest = z.infer<typeof PutClusterPolicyRequestSchema>

export const RebootBrokerRequestSchema = z
  .object({
    BrokerIds: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The list of broker IDs to be rebooted. The reboot-broker operation supports rebooting one broker at a time.</p>\n         ',
        }),
    ),
  })
  .meta({ description: 'Reboots a node.' })
  .meta({ ref: 'RebootBrokerRequest' })

export type RebootBrokerRequest = z.infer<typeof RebootBrokerRequestSchema>

export const TagResourceRequestSchema = z
  .object({
    Tags: z.intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description: '\n            <p>The key-value pair for the resource tag.</p>\n         ',
        }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateBrokerCountRequestSchema = z
  .object({
    CurrentVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
        }),
    ),
    TargetNumberOfBrokerNodes: z.intersection(
      IntegerMin1Max15Schema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The number of broker nodes that you want the cluster to have after this operation completes successfully.</p>\n         ',
        }),
    ),
  })
  .meta({ ref: 'UpdateBrokerCountRequest' })

export type UpdateBrokerCountRequest = z.infer<typeof UpdateBrokerCountRequestSchema>

export const UpdateBrokerTypeRequestSchema = z
  .object({
    CurrentVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The cluster version that you want to change. After this operation completes successfully, the cluster will have a new version.</p>\n         ',
        }),
    ),
    TargetInstanceType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The Amazon MSK broker type that you want all of the brokers in this cluster to be.</p>\n         ',
        }),
    ),
  })
  .meta({ ref: 'UpdateBrokerTypeRequest' })

export type UpdateBrokerTypeRequest = z.infer<typeof UpdateBrokerTypeRequestSchema>

export const UpdateBrokerStorageRequestSchema = z
  .object({
    CurrentVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
        }),
    ),
    TargetBrokerEBSVolumeInfo: z.intersection(
      ListOfBrokerEBSVolumeInfoSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>Describes the target volume size and the ID of the broker to apply the update to.</p>\n         ',
        }),
    ),
  })
  .meta({ ref: 'UpdateBrokerStorageRequest' })

export type UpdateBrokerStorageRequest = z.infer<typeof UpdateBrokerStorageRequestSchema>

export const UpdateClusterConfigurationRequestSchema = z
  .object({
    ConfigurationInfo: z.intersection(
      ConfigurationInfoSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>Represents the configuration that you want MSK to use for the brokers in a cluster.</p>\n         ',
        }),
    ),
    CurrentVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The version of the cluster that needs to be updated.</p>\n         ',
        }),
    ),
  })
  .meta({ ref: 'UpdateClusterConfigurationRequest' })

export type UpdateClusterConfigurationRequest = z.infer<
  typeof UpdateClusterConfigurationRequestSchema
>

export const UpdateClusterKafkaVersionRequestSchema = z
  .object({
    ConfigurationInfo: z
      .intersection(
        ConfigurationInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The custom configuration that should be applied on the new version of cluster.</p>\n            ',
          }),
      )
      .exactOptional(),
    CurrentVersion: z.intersection(
      StringSchema,
      z.any().meta({ description: '\n            <p>Current cluster version.</p>\n            ' }),
    ),
    TargetKafkaVersion: z.intersection(
      StringSchema,
      z.any().meta({ description: '\n            <p>Target Kafka version.</p>\n            ' }),
    ),
  })
  .meta({ ref: 'UpdateClusterKafkaVersionRequest' })

export type UpdateClusterKafkaVersionRequest = z.infer<
  typeof UpdateClusterKafkaVersionRequestSchema
>

export const UpdateMonitoringRequestSchema = z
  .object({
    CurrentVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
        }),
    ),
    EnhancedMonitoring: z
      .intersection(
        EnhancedMonitoringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Specifies which Apache Kafka metrics Amazon MSK gathers and sends to Amazon CloudWatch for this cluster.</p>\n         ',
          }),
      )
      .exactOptional(),
    OpenMonitoring: z
      .intersection(
        OpenMonitoringInfoSchema,
        z
          .any()
          .meta({
            description: '\n            <p>The settings for open monitoring.</p>\n         ',
          }),
      )
      .exactOptional(),
    LoggingInfo: z.intersection(LoggingInfoSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Request body for UpdateMonitoring.' })
  .meta({ ref: 'UpdateMonitoringRequest' })

export type UpdateMonitoringRequest = z.infer<typeof UpdateMonitoringRequestSchema>

export const UpdateSecurityRequestSchema = z
  .object({
    ClientAuthentication: z
      .intersection(
        ClientAuthenticationSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all client authentication related information.</p>\n         ',
          }),
      )
      .exactOptional(),
    CurrentVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
        }),
    ),
    EncryptionInfo: z
      .intersection(
        EncryptionInfoSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Includes all encryption-related information.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSecurityRequest' })

export type UpdateSecurityRequest = z.infer<typeof UpdateSecurityRequestSchema>

export const UpdateStorageRequestSchema = z
  .object({
    CurrentVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
        }),
    ),
    ProvisionedThroughput: z
      .intersection(
        ProvisionedThroughputSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>EBS volume provisioned throughput information.</p>\n         ',
          }),
      )
      .exactOptional(),
    StorageMode: z
      .intersection(
        StorageModeSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>Controls storage mode for supported storage tiers.</p>\n         ',
          }),
      )
      .exactOptional(),
    VolumeSizeGB: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: '\n            <p>size of the EBS volume to update.</p>\n         ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '\n            <p>Request object for UpdateStorage api. Its used to update the storage attributes for the cluster.</p>\n         ',
  })
  .meta({ ref: 'UpdateStorageRequest' })

export type UpdateStorageRequest = z.infer<typeof UpdateStorageRequestSchema>

export const UpdateConfigurationRequestSchema = z
  .object({
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '\n            <p>The description of the configuration revision.</p>\n         ',
          }),
      )
      .exactOptional(),
    ServerProperties: z.intersection(
      BlobSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
        }),
    ),
  })
  .meta({ ref: 'UpdateConfigurationRequest' })

export type UpdateConfigurationRequest = z.infer<typeof UpdateConfigurationRequestSchema>

export const UpdateConnectivityRequestSchema = z
  .object({
    ConnectivityInfo: z.intersection(
      ConnectivityInfoSchema,
      z
        .any()
        .meta({
          description:
            '\n            <p>Information about the broker access configuration.</p>\n         ',
        }),
    ),
    CurrentVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
        }),
    ),
  })
  .meta({ description: 'Request body for UpdateConnectivity.' })
  .meta({ ref: 'UpdateConnectivityRequest' })

export type UpdateConnectivityRequest = z.infer<typeof UpdateConnectivityRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
