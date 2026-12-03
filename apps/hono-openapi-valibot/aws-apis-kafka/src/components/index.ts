import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: '__string' }))

export type String = v.InferOutput<typeof StringSchema>

export const UnprocessedScramSecretSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Error code for associate/disassociate failure.</p>\n         ',
            ),
          ),
        ]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Error message for associate/disassociate failure.</p>\n         ',
            ),
          ),
        ]),
        SecretArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>AWS Secrets Manager secret ARN.</p>\n         '),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Error info for scram secret associate/disassociate failure.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'UnprocessedScramSecret' }),
)

export type UnprocessedScramSecret = v.InferOutput<typeof UnprocessedScramSecretSchema>

export const ListOfUnprocessedScramSecretSchema = v.pipe(
  v.array(UnprocessedScramSecretSchema),
  v.metadata({ ref: '__listOfUnprocessedScramSecret' }),
)

export type ListOfUnprocessedScramSecret = v.InferOutput<typeof ListOfUnprocessedScramSecretSchema>

export const BatchAssociateScramSecretResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          ),
        ),
      ]),
      UnprocessedScramSecrets: v.intersect([
        ListOfUnprocessedScramSecretSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>List of errors when associating secrets to cluster.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchAssociateScramSecretResponse' }),
)

export type BatchAssociateScramSecretResponse = v.InferOutput<
  typeof BatchAssociateScramSecretResponseSchema
>

export const BadRequestExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'BadRequestException' }))

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const UnauthorizedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnauthorizedException' }),
)

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const InternalServerErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerErrorException' }),
)

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ForbiddenException' }))

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NotFoundException' }))

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUnavailableException' }),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRequestsException' }),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const ClusterStateSchema = v.pipe(
  v.pipe(
    v.picklist([
      'ACTIVE',
      'CREATING',
      'DELETING',
      'FAILED',
      'HEALING',
      'MAINTENANCE',
      'REBOOTING_BROKER',
      'UPDATING',
    ]),
    v.description('\n            <p>The state of the Apache Kafka cluster.</p>\n         '),
  ),
  v.metadata({ ref: 'ClusterState' }),
)

export type ClusterState = v.InferOutput<typeof ClusterStateSchema>

export const CreateClusterResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          ),
        ),
      ]),
      ClusterName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The name of the MSK cluster.</p>\n         '),
        ),
      ]),
      State: v.intersect([
        ClusterStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateClusterResponse' }),
)

export type CreateClusterResponse = v.InferOutput<typeof CreateClusterResponseSchema>

export const BrokerAZDistributionSchema = v.pipe(
  v.pipe(
    v.literal('DEFAULT'),
    v.description(
      "\n            <p>The distribution of broker nodes across Availability Zones. This is an optional parameter. If you don't specify it, Amazon MSK gives it the value DEFAULT. You can also explicitly set this parameter to the value DEFAULT. No other values are currently allowed.</p>\n         <p>Amazon MSK distributes the broker nodes evenly across the Availability Zones that correspond to the subnets you provide when you create the cluster.</p>\n         ",
    ),
  ),
  v.metadata({ ref: 'BrokerAZDistribution' }),
)

export type BrokerAZDistribution = v.InferOutput<typeof BrokerAZDistributionSchema>

export const ListOfStringSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: '__listOf__string' }),
)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const StringMin5Max32Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(32)),
  v.metadata({ ref: '__stringMin5Max32' }),
)

export type StringMin5Max32 = v.InferOutput<typeof StringMin5Max32Schema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: '__boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const IntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: '__integer' }),
)

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ProvisionedThroughputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Enabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Provisioned throughput is enabled or not.</p>\n         ',
            ),
          ),
        ]),
        VolumeThroughput: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Throughput value of the EBS volumes for the data drive on each kafka broker node in MiB per second.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Contains information about provisioned throughput for EBS storage volumes attached to kafka broker nodes.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'ProvisionedThroughput' }),
)

export type ProvisionedThroughput = v.InferOutput<typeof ProvisionedThroughputSchema>

export const IntegerMin1Max16384Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16384)),
  v.metadata({ ref: '__integerMin1Max16384' }),
)

export type IntegerMin1Max16384 = v.InferOutput<typeof IntegerMin1Max16384Schema>

export const EBSStorageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProvisionedThroughput: v.intersect([
          ProvisionedThroughputSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>EBS volume provisioned throughput information.</p>\n         ',
            ),
          ),
        ]),
        VolumeSize: v.intersect([
          IntegerMin1Max16384Schema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The size in GiB of the EBS volume for the data drive on each broker node.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Contains information about the EBS storage volumes attached to Apache Kafka broker nodes.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'EBSStorageInfo' }),
)

export type EBSStorageInfo = v.InferOutput<typeof EBSStorageInfoSchema>

export const StorageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EbsStorageInfo: v.intersect([
          EBSStorageInfoSchema,
          v.pipe(v.any(), v.description('\n            <p>EBS volume information.</p>\n         ')),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Contains information about storage volumes attached to MSK broker nodes.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'StorageInfo' }),
)

export type StorageInfo = v.InferOutput<typeof StorageInfoSchema>

export const PublicAccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The value DISABLED indicates that public access is turned off. SERVICE_PROVIDED_EIPS indicates that public access is turned on.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Public access control for brokers.'),
  ),
  v.metadata({ ref: 'PublicAccess' }),
)

export type PublicAccess = v.InferOutput<typeof PublicAccessSchema>

export const VpcConnectivityScramSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Enabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>SASL/SCRAM authentication is on or off for VPC connectivity.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Details for SASL/SCRAM client authentication for VPC connectivity.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'VpcConnectivityScram' }),
)

export type VpcConnectivityScram = v.InferOutput<typeof VpcConnectivityScramSchema>

export const VpcConnectivityIamSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Enabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>SASL/IAM authentication is on or off for VPC connectivity.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Details for IAM access control for VPC connectivity.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'VpcConnectivityIam' }),
)

export type VpcConnectivityIam = v.InferOutput<typeof VpcConnectivityIamSchema>

export const VpcConnectivitySaslSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Scram: v.intersect([
          VpcConnectivityScramSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Details for SASL/SCRAM client authentication for VPC connectivity.</p>\n         ',
            ),
          ),
        ]),
        Iam: v.intersect([
          VpcConnectivityIamSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Details for SASL/IAM client authentication for VPC connectivity.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Details for SASL client authentication for VPC connectivity.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'VpcConnectivitySasl' }),
)

export type VpcConnectivitySasl = v.InferOutput<typeof VpcConnectivitySaslSchema>

export const VpcConnectivityTlsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Enabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>TLS authentication is on or off for VPC connectivity.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Details for TLS client authentication for VPC connectivity.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'VpcConnectivityTls' }),
)

export type VpcConnectivityTls = v.InferOutput<typeof VpcConnectivityTlsSchema>

export const VpcConnectivityClientAuthenticationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Sasl: v.intersect([
          VpcConnectivitySaslSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>SASL authentication type details for VPC connectivity.</p>\n         ',
            ),
          ),
        ]),
        Tls: v.intersect([
          VpcConnectivityTlsSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>TLS authentication type details for VPC connectivity.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Includes all client authentication information for VPC connectivity.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'VpcConnectivityClientAuthentication' }),
)

export type VpcConnectivityClientAuthentication = v.InferOutput<
  typeof VpcConnectivityClientAuthenticationSchema
>

export const VpcConnectivitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ClientAuthentication: v.intersect([
          VpcConnectivityClientAuthenticationSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Includes all client authentication information for VPC connectivity.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description('VPC connectivity access control for brokers.'),
  ),
  v.metadata({ ref: 'VpcConnectivity' }),
)

export type VpcConnectivity = v.InferOutput<typeof VpcConnectivitySchema>

export const ConnectivityInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PublicAccess: v.intersect([
          PublicAccessSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Public access control for brokers.</p>\n         '),
          ),
        ]),
        VpcConnectivity: v.intersect([
          VpcConnectivitySchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>VPC connectivity access control for brokers.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Information about the broker access configuration.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'ConnectivityInfo' }),
)

export type ConnectivityInfo = v.InferOutput<typeof ConnectivityInfoSchema>

export const ScramSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Enabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>SASL/SCRAM authentication is enabled or not.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>Details for SASL/SCRAM client authentication.</p>\n         '),
  ),
  v.metadata({ ref: 'Scram' }),
)

export type Scram = v.InferOutput<typeof ScramSchema>

export const IamSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Enabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Indicates whether IAM access control is enabled.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>Details for IAM access control.</p>\n         '),
  ),
  v.metadata({ ref: 'Iam' }),
)

export type Iam = v.InferOutput<typeof IamSchema>

export const SaslSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Scram: v.intersect([
          ScramSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Details for SASL/SCRAM client authentication.</p>\n         ',
            ),
          ),
        ]),
        Iam: v.intersect([
          IamSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Indicates whether IAM access control is enabled.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>Details for client authentication using SASL.</p>\n         '),
  ),
  v.metadata({ ref: 'Sasl' }),
)

export type Sasl = v.InferOutput<typeof SaslSchema>

export const TlsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CertificateAuthorityArnList: v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>List of ACM Certificate Authority ARNs.</p>\n         ',
            ),
          ),
        ]),
        Enabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Specifies whether you want to turn on or turn off TLS authentication.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>Details for client authentication using TLS.</p>\n         '),
  ),
  v.metadata({ ref: 'Tls' }),
)

export type Tls = v.InferOutput<typeof TlsSchema>

export const UnauthenticatedSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Specifies whether you want to turn on or turn off unauthenticated traffic to your cluster.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'Unauthenticated' }),
)

export type Unauthenticated = v.InferOutput<typeof UnauthenticatedSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: '__long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const EncryptionAtRestSchema = v.pipe(
  v.pipe(
    v.object({
      DataVolumeKMSKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "\n            <p>The ARN of the AWS KMS key for encrypting data at rest. If you don't specify a KMS key, MSK creates one for you and uses it.</p>\n         ",
          ),
        ),
      ]),
    }),
    v.description('\n            <p>The data-volume encryption details.</p>\n         '),
  ),
  v.metadata({ ref: 'EncryptionAtRest' }),
)

export type EncryptionAtRest = v.InferOutput<typeof EncryptionAtRestSchema>

export const ClientBrokerSchema = v.pipe(
  v.pipe(
    v.picklist(['TLS', 'TLS_PLAINTEXT', 'PLAINTEXT']),
    v.description('\n            <p>Client-broker encryption in transit setting.</p>\n         '),
  ),
  v.metadata({ ref: 'ClientBroker' }),
)

export type ClientBroker = v.InferOutput<typeof ClientBrokerSchema>

export const EncryptionInTransitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ClientBroker: v.intersect([
          ClientBrokerSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Indicates the encryption setting for data in transit between clients and brokers. The following are the possible values.</p>\n            <p>\n               TLS means that client-broker communication is enabled with TLS only.</p>\n            <p>\n               TLS_PLAINTEXT means that client-broker communication is enabled for both TLS-encrypted, as well as plaintext data.</p>\n            <p>\n               PLAINTEXT means that client-broker communication is enabled in plaintext only.</p>\n            <p>The default value is TLS_PLAINTEXT.</p>\n         ',
            ),
          ),
        ]),
        InCluster: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>When set to true, it indicates that data communication among the broker nodes of the cluster is encrypted. When set to false, the communication happens in plaintext.</p>\n            <p>The default value is true.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>The settings for encrypting data in transit.</p>\n         '),
  ),
  v.metadata({ ref: 'EncryptionInTransit' }),
)

export type EncryptionInTransit = v.InferOutput<typeof EncryptionInTransitSchema>

export const JmxExporterInfoSchema = v.pipe(
  v.pipe(
    v.object({
      EnabledInBroker: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
          ),
        ),
      ]),
    }),
    v.description(
      '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'JmxExporterInfo' }),
)

export type JmxExporterInfo = v.InferOutput<typeof JmxExporterInfoSchema>

export const NodeExporterInfoSchema = v.pipe(
  v.pipe(
    v.object({
      EnabledInBroker: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
          ),
        ),
      ]),
    }),
    v.description(
      '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'NodeExporterInfo' }),
)

export type NodeExporterInfo = v.InferOutput<typeof NodeExporterInfoSchema>

export const PrometheusInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JmxExporter: v.intersect([
          JmxExporterInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
            ),
          ),
        ]),
        NodeExporter: v.intersect([
          NodeExporterInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>Prometheus settings.</p>\n         '),
  ),
  v.metadata({ ref: 'PrometheusInfo' }),
)

export type PrometheusInfo = v.InferOutput<typeof PrometheusInfoSchema>

export const CloudWatchLogsSchema = v.pipe(
  v.object({
    Enabled: v.intersect([BooleanSchema, v.any()]),
    LogGroup: v.optional(v.intersect([StringSchema, v.any()])),
  }),
  v.metadata({ ref: 'CloudWatchLogs' }),
)

export type CloudWatchLogs = v.InferOutput<typeof CloudWatchLogsSchema>

export const FirehoseSchema = v.pipe(
  v.object({
    DeliveryStream: v.optional(v.intersect([StringSchema, v.any()])),
    Enabled: v.intersect([BooleanSchema, v.any()]),
  }),
  v.metadata({ ref: 'Firehose' }),
)

export type Firehose = v.InferOutput<typeof FirehoseSchema>

export const S3Schema = v.pipe(
  v.object({
    Bucket: v.optional(v.intersect([StringSchema, v.any()])),
    Enabled: v.intersect([BooleanSchema, v.any()]),
    Prefix: v.optional(v.intersect([StringSchema, v.any()])),
  }),
  v.metadata({ ref: 'S3' }),
)

export type S3 = v.InferOutput<typeof S3Schema>

export const BrokerLogsSchema = v.pipe(
  v.partial(
    v.object({
      CloudWatchLogs: v.intersect([CloudWatchLogsSchema, v.any()]),
      Firehose: v.intersect([FirehoseSchema, v.any()]),
      S3: v.intersect([S3Schema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'BrokerLogs' }),
)

export type BrokerLogs = v.InferOutput<typeof BrokerLogsSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ClusterTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['PROVISIONED', 'SERVERLESS']),
    v.description('\n            <p>The type of cluster.</p>\n         '),
  ),
  v.metadata({ ref: 'ClusterType' }),
)

export type ClusterType = v.InferOutput<typeof ClusterTypeSchema>

export const CreateClusterV2ResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          ),
        ),
      ]),
      ClusterName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The name of the MSK cluster.</p>\n         '),
        ),
      ]),
      State: v.intersect([
        ClusterStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
          ),
        ),
      ]),
      ClusterType: v.intersect([
        ClusterTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The type of the cluster. The possible states are PROVISIONED or SERVERLESS.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateClusterV2Response' }),
)

export type CreateClusterV2Response = v.InferOutput<typeof CreateClusterV2ResponseSchema>

export const BrokerNodeGroupInfoSchema = v.pipe(
  v.pipe(
    v.object({
      BrokerAZDistribution: v.optional(
        v.intersect([
          BrokerAZDistributionSchema,
          v.pipe(
            v.any(),
            v.description(
              "\n            <p>The distribution of broker nodes across Availability Zones. This is an optional parameter. If you don't specify it, Amazon MSK gives it the value DEFAULT. You can also explicitly set this parameter to the value DEFAULT. No other values are currently allowed.</p>\n         <p>Amazon MSK distributes the broker nodes evenly across the Availability Zones that correspond to the subnets you provide when you create the cluster.</p>\n         ",
            ),
          ),
        ]),
      ),
      ClientSubnets: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "\n            <p>The list of subnets to connect to in the client virtual private cloud (VPC). AWS creates elastic network interfaces inside these subnets. Client applications use elastic network interfaces to produce and consume data. Client subnets can't occupy the Availability Zone with ID use use1-az3.</p>\n         ",
          ),
        ),
      ]),
      InstanceType: v.intersect([
        StringMin5Max32Schema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The type of Amazon EC2 instances to use for Apache Kafka brokers. The following instance types are allowed: kafka.m5.large, kafka.m5.xlarge, kafka.m5.2xlarge,\nkafka.m5.4xlarge, kafka.m5.12xlarge, and kafka.m5.24xlarge.</p>\n         ',
          ),
        ),
      ]),
      SecurityGroups: v.optional(
        v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "\n            <p>The AWS security groups to associate with the elastic network interfaces in order to specify who can connect to and communicate with the Amazon MSK cluster. If you don't specify a security group, Amazon MSK uses the default security group associated with the VPC.</p>\n         ",
            ),
          ),
        ]),
      ),
      StorageInfo: v.optional(
        v.intersect([
          StorageInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Contains information about storage volumes attached to MSK broker nodes.</p>\n         ',
            ),
          ),
        ]),
      ),
      ConnectivityInfo: v.optional(
        v.intersect([
          ConnectivityInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about the broker access configuration.</p>\n         ',
            ),
          ),
        ]),
      ),
      ZoneIds: v.optional(
        v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The list of zoneIds for the cluster in the virtual private cloud (VPC).</p>\n         ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '\n            <p>Describes the setup to be used for Apache Kafka broker nodes in the cluster.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'BrokerNodeGroupInfo' }),
)

export type BrokerNodeGroupInfo = v.InferOutput<typeof BrokerNodeGroupInfoSchema>

export const ClientAuthenticationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Sasl: v.intersect([
          SaslSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
            ),
          ),
        ]),
        Tls: v.intersect([
          TlsSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Details for ClientAuthentication using TLS.</p>\n         ',
            ),
          ),
        ]),
        Unauthenticated: v.intersect([
          UnauthenticatedSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Contains information about unauthenticated traffic to the cluster.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Includes all client authentication information.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'ClientAuthentication' }),
)

export type ClientAuthentication = v.InferOutput<typeof ClientAuthenticationSchema>

export const ConfigurationInfoSchema = v.pipe(
  v.pipe(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>ARN of the configuration to use.</p>\n         '),
        ),
      ]),
      Revision: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The revision of the configuration to use.</p>\n         ',
          ),
        ),
      ]),
    }),
    v.description(
      '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'ConfigurationInfo' }),
)

export type ConfigurationInfo = v.InferOutput<typeof ConfigurationInfoSchema>

export const EncryptionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EncryptionAtRest: v.intersect([
          EncryptionAtRestSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The data-volume encryption details.</p>\n         '),
          ),
        ]),
        EncryptionInTransit: v.intersect([
          EncryptionInTransitSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The details for encryption in transit.</p>\n         '),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'EncryptionInfo' }),
)

export type EncryptionInfo = v.InferOutput<typeof EncryptionInfoSchema>

export const EnhancedMonitoringSchema = v.pipe(
  v.pipe(
    v.picklist(['DEFAULT', 'PER_BROKER', 'PER_TOPIC_PER_BROKER', 'PER_TOPIC_PER_PARTITION']),
    v.description(
      '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'EnhancedMonitoring' }),
)

export type EnhancedMonitoring = v.InferOutput<typeof EnhancedMonitoringSchema>

export const OpenMonitoringInfoSchema = v.pipe(
  v.pipe(
    v.object({
      Prometheus: v.intersect([
        PrometheusInfoSchema,
        v.pipe(v.any(), v.description('\n            <p>Prometheus settings.</p>\n         ')),
      ]),
    }),
    v.description('\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         '),
  ),
  v.metadata({ ref: 'OpenMonitoringInfo' }),
)

export type OpenMonitoringInfo = v.InferOutput<typeof OpenMonitoringInfoSchema>

export const StringMin1Max128Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: '__stringMin1Max128' }),
)

export type StringMin1Max128 = v.InferOutput<typeof StringMin1Max128Schema>

export const LoggingInfoSchema = v.pipe(
  v.object({ BrokerLogs: v.intersect([BrokerLogsSchema, v.any()]) }),
  v.metadata({ ref: 'LoggingInfo' }),
)

export type LoggingInfo = v.InferOutput<typeof LoggingInfoSchema>

export const IntegerMin1Max15Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(15)),
  v.metadata({ ref: '__integerMin1Max15' }),
)

export type IntegerMin1Max15 = v.InferOutput<typeof IntegerMin1Max15Schema>

export const StorageModeSchema = v.pipe(
  v.pipe(
    v.picklist(['LOCAL', 'TIERED']),
    v.description('Controls storage mode for various supported storage tiers.'),
  ),
  v.metadata({ ref: 'StorageMode' }),
)

export type StorageMode = v.InferOutput<typeof StorageModeSchema>

export const VpcConfigSchema = v.pipe(
  v.pipe(
    v.object({
      SubnetIds: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The IDs of the subnets associated with the cluster.</p>\n         ',
          ),
        ),
      ]),
      SecurityGroupIds: v.optional(
        v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The IDs of the security groups associated with the cluster.</p>\n         ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'VpcConfig' }),
)

export type VpcConfig = v.InferOutput<typeof VpcConfigSchema>

export const ListOfVpcConfigSchema = v.pipe(
  v.array(VpcConfigSchema),
  v.metadata({ ref: '__listOfVpcConfig' }),
)

export type ListOfVpcConfig = v.InferOutput<typeof ListOfVpcConfigSchema>

export const ServerlessSaslSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Iam: v.intersect([
          IamSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Indicates whether IAM access control is enabled.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>Details for client authentication using SASL.</p>\n         '),
  ),
  v.metadata({ ref: 'ServerlessSasl' }),
)

export type ServerlessSasl = v.InferOutput<typeof ServerlessSaslSchema>

export const ServerlessClientAuthenticationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Sasl: v.intersect([
          ServerlessSaslSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Includes all client authentication information.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'ServerlessClientAuthentication' }),
)

export type ServerlessClientAuthentication = v.InferOutput<
  typeof ServerlessClientAuthenticationSchema
>

export const TimestampIso8601Schema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: '__timestampIso8601' }),
)

export type TimestampIso8601 = v.InferOutput<typeof TimestampIso8601Schema>

export const ConfigurationRevisionSchema = v.pipe(
  v.pipe(
    v.object({
      CreationTime: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The time when the configuration revision was created.</p>\n         ',
          ),
        ),
      ]),
      Description: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The description of the configuration revision.</p>\n         ',
            ),
          ),
        ]),
      ),
      Revision: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('\n            <p>The revision number.</p>\n         ')),
      ]),
    }),
    v.description('\n            <p>Describes a configuration revision.</p>\n         '),
  ),
  v.metadata({ ref: 'ConfigurationRevision' }),
)

export type ConfigurationRevision = v.InferOutput<typeof ConfigurationRevisionSchema>

export const ConfigurationStateSchema = v.pipe(
  v.pipe(
    v.picklist(['ACTIVE', 'DELETING', 'DELETE_FAILED']),
    v.description('\n            <p>The state of a configuration.</p>\n         '),
  ),
  v.metadata({ ref: 'ConfigurationState' }),
)

export type ConfigurationState = v.InferOutput<typeof ConfigurationStateSchema>

export const CreateConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The time when the configuration was created.</p>\n         ',
          ),
        ),
      ]),
      LatestRevision: v.intersect([
        ConfigurationRevisionSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>Latest revision of the configuration.</p>\n         '),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The name of the configuration.</p>\n         '),
        ),
      ]),
      State: v.intersect([
        ConfigurationStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateConfigurationResponse' }),
)

export type CreateConfigurationResponse = v.InferOutput<typeof CreateConfigurationResponseSchema>

export const VpcConnectionStateSchema = v.pipe(
  v.pipe(
    v.picklist([
      'CREATING',
      'AVAILABLE',
      'INACTIVE',
      'DEACTIVATING',
      'DELETING',
      'FAILED',
      'REJECTED',
      'REJECTING',
    ]),
    v.description('\n            <p>The state of a VPC connection.</p>\n         '),
  ),
  v.metadata({ ref: 'VpcConnectionState' }),
)

export type VpcConnectionState = v.InferOutput<typeof VpcConnectionStateSchema>

export const MapOfStringSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: '__mapOf__string' }),
)

export type MapOfString = v.InferOutput<typeof MapOfStringSchema>

export const CreateVpcConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      VpcConnectionArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('\n            <p>The VPC connection ARN.</p>\n         ')),
      ]),
      State: v.intersect([
        VpcConnectionStateSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The State of Vpc Connection.</p>\n         '),
        ),
      ]),
      Authentication: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The authentication type of VPC connection.</p>\n         ',
          ),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The VPC ID of the VPC connection.</p>\n         '),
        ),
      ]),
      ClientSubnets: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The list of client subnets.</p>\n         '),
        ),
      ]),
      SecurityGroups: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The list of security groups.</p>\n         '),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The creation time of VPC connection.</p>\n         '),
        ),
      ]),
      Tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>A map of tags for the VPC connection.</p>\n         '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateVpcConnectionResponse' }),
)

export type CreateVpcConnectionResponse = v.InferOutput<typeof CreateVpcConnectionResponseSchema>

export const DeleteClusterResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          ),
        ),
      ]),
      State: v.intersect([
        ClusterStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteClusterResponse' }),
)

export type DeleteClusterResponse = v.InferOutput<typeof DeleteClusterResponseSchema>

export const DeleteClusterPolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteClusterPolicyResponse' }),
)

export type DeleteClusterPolicyResponse = v.InferOutput<typeof DeleteClusterPolicyResponseSchema>

export const DeleteConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies an MSK configuration.</p>\n         ',
          ),
        ),
      ]),
      State: v.intersect([
        ConfigurationStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteConfigurationResponse' }),
)

export type DeleteConfigurationResponse = v.InferOutput<typeof DeleteConfigurationResponseSchema>

export const DeleteVpcConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      VpcConnectionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies an MSK VPC connection.</p>\n         ',
          ),
        ),
      ]),
      State: v.intersect([
        VpcConnectionStateSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The state of the VPC connection.</p>\n         '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteVpcConnectionResponse' }),
)

export type DeleteVpcConnectionResponse = v.InferOutput<typeof DeleteVpcConnectionResponseSchema>

export const BrokerSoftwareInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigurationArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "\n            <p>The Amazon Resource Name (ARN) of the configuration used for the cluster. This field isn't visible in this preview release.</p>\n         ",
            ),
          ),
        ]),
        ConfigurationRevision: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              "\n            <p>The revision of the configuration to use. This field isn't visible in this preview release.</p>\n         ",
            ),
          ),
        ]),
        KafkaVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The version of Apache Kafka.</p>\n         '),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Information about the current software installed on the cluster.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'BrokerSoftwareInfo' }),
)

export type BrokerSoftwareInfo = v.InferOutput<typeof BrokerSoftwareInfoSchema>

export const JmxExporterSchema = v.pipe(
  v.pipe(
    v.object({
      EnabledInBroker: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
          ),
        ),
      ]),
    }),
    v.description(
      '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'JmxExporter' }),
)

export type JmxExporter = v.InferOutput<typeof JmxExporterSchema>

export const NodeExporterSchema = v.pipe(
  v.pipe(
    v.object({
      EnabledInBroker: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
          ),
        ),
      ]),
    }),
    v.description(
      '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'NodeExporter' }),
)

export type NodeExporter = v.InferOutput<typeof NodeExporterSchema>

export const PrometheusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JmxExporter: v.intersect([
          JmxExporterSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Indicates whether you want to turn on or turn off the JMX Exporter.</p>\n         ',
            ),
          ),
        ]),
        NodeExporter: v.intersect([
          NodeExporterSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Indicates whether you want to turn on or turn off the Node Exporter.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>Prometheus settings.</p>\n         '),
  ),
  v.metadata({ ref: 'Prometheus' }),
)

export type Prometheus = v.InferOutput<typeof PrometheusSchema>

export const OpenMonitoringSchema = v.pipe(
  v.pipe(
    v.object({
      Prometheus: v.intersect([
        PrometheusSchema,
        v.pipe(v.any(), v.description('\n            <p>Prometheus settings.</p>\n         ')),
      ]),
    }),
    v.description('\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         '),
  ),
  v.metadata({ ref: 'OpenMonitoring' }),
)

export type OpenMonitoring = v.InferOutput<typeof OpenMonitoringSchema>

export const StateInfoSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.intersect([StringSchema, v.any()]),
      Message: v.intersect([StringSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'StateInfo' }),
)

export type StateInfo = v.InferOutput<typeof StateInfoSchema>

export const ClusterInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ActiveOperationArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Arn of active cluster operation.</p>\n         '),
          ),
        ]),
        BrokerNodeGroupInfo: v.intersect([
          BrokerNodeGroupInfoSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Information about the broker nodes.</p>\n         '),
          ),
        ]),
        ClientAuthentication: v.intersect([
          ClientAuthenticationSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Includes all client authentication information.</p>\n         ',
            ),
          ),
        ]),
        ClusterArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies the cluster.</p>\n         ',
            ),
          ),
        ]),
        ClusterName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The name of the cluster.</p>\n         '),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampIso8601Schema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The time when the cluster was created.</p>\n         '),
          ),
        ]),
        CurrentBrokerSoftwareInfo: v.intersect([
          BrokerSoftwareInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about the version of software currently deployed on the Apache Kafka brokers in the cluster.</p>\n         ',
            ),
          ),
        ]),
        CurrentVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The current version of the MSK cluster.</p>\n         ',
            ),
          ),
        ]),
        EncryptionInfo: v.intersect([
          EncryptionInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Includes all encryption-related information.</p>\n         ',
            ),
          ),
        ]),
        EnhancedMonitoring: v.intersect([
          EnhancedMonitoringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
            ),
          ),
        ]),
        OpenMonitoring: v.intersect([
          OpenMonitoringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Settings for open monitoring using Prometheus.</p>\n         ',
            ),
          ),
        ]),
        LoggingInfo: v.intersect([LoggingInfoSchema, v.any()]),
        NumberOfBrokerNodes: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
            ),
          ),
        ]),
        State: v.intersect([
          ClusterStateSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
            ),
          ),
        ]),
        StateInfo: v.intersect([StateInfoSchema, v.any()]),
        Tags: v.intersect([
          MapOfStringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Tags attached to the cluster.</p>\n         '),
          ),
        ]),
        ZookeeperConnectString: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The connection string to use to connect to the Apache ZooKeeper cluster.</p>\n         ',
            ),
          ),
        ]),
        ZookeeperConnectStringTls: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The connection string to use to connect to zookeeper cluster on Tls port.</p>\n         ',
            ),
          ),
        ]),
        StorageMode: v.intersect([
          StorageModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>Returns information about a cluster.</p>\n         '),
  ),
  v.metadata({ ref: 'ClusterInfo' }),
)

export type ClusterInfo = v.InferOutput<typeof ClusterInfoSchema>

export const DescribeClusterResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterInfo: v.intersect([
        ClusterInfoSchema,
        v.pipe(v.any(), v.description('\n            <p>The cluster information.</p>\n         ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeClusterResponse' }),
)

export type DescribeClusterResponse = v.InferOutput<typeof DescribeClusterResponseSchema>

export const ProvisionedSchema = v.pipe(
  v.pipe(
    v.object({
      BrokerNodeGroupInfo: v.intersect([
        BrokerNodeGroupInfoSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>Information about the brokers.</p>\n         '),
        ),
      ]),
      CurrentBrokerSoftwareInfo: v.optional(
        v.intersect([
          BrokerSoftwareInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about the Apache Kafka version deployed on the brokers.</p>\n         ',
            ),
          ),
        ]),
      ),
      ClientAuthentication: v.optional(
        v.intersect([
          ClientAuthenticationSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Includes all client authentication information.</p>\n         ',
            ),
          ),
        ]),
      ),
      EncryptionInfo: v.optional(
        v.intersect([
          EncryptionInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Includes all encryption-related information.</p>\n         ',
            ),
          ),
        ]),
      ),
      EnhancedMonitoring: v.optional(
        v.intersect([
          EnhancedMonitoringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
            ),
          ),
        ]),
      ),
      OpenMonitoring: v.optional(
        v.intersect([
          OpenMonitoringInfoSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The settings for open monitoring.</p>\n         '),
          ),
        ]),
      ),
      LoggingInfo: v.optional(
        v.intersect([
          LoggingInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Log delivery information for the cluster.</p>\n         ',
            ),
          ),
        ]),
      ),
      NumberOfBrokerNodes: v.intersect([
        IntegerMin1Max15Schema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
          ),
        ),
      ]),
      ZookeeperConnectString: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The connection string to use to connect to the Apache ZooKeeper cluster.</p>\n         ',
            ),
          ),
        ]),
      ),
      ZookeeperConnectStringTls: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The connection string to use to connect to the Apache ZooKeeper cluster on a TLS port.</p>\n         ',
            ),
          ),
        ]),
      ),
      StorageMode: v.optional(
        v.intersect([
          StorageModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
            ),
          ),
        ]),
      ),
    }),
    v.description('\n            <p>Provisioned cluster.</p>\n         '),
  ),
  v.metadata({ ref: 'Provisioned' }),
)

export type Provisioned = v.InferOutput<typeof ProvisionedSchema>

export const ServerlessSchema = v.pipe(
  v.pipe(
    v.object({
      VpcConfigs: v.intersect([
        ListOfVpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
          ),
        ),
      ]),
      ClientAuthentication: v.optional(
        v.intersect([
          ServerlessClientAuthenticationSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Includes all client authentication information.</p>\n         ',
            ),
          ),
        ]),
      ),
    }),
    v.description('\n            <p>Serverless cluster.</p>\n         '),
  ),
  v.metadata({ ref: 'Serverless' }),
)

export type Serverless = v.InferOutput<typeof ServerlessSchema>

export const ClusterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ActiveOperationArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies a cluster operation.</p>\n         ',
            ),
          ),
        ]),
        ClusterType: v.intersect([
          ClusterTypeSchema,
          v.pipe(v.any(), v.description('\n            <p>Cluster Type.</p>\n         ')),
        ]),
        ClusterArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies the cluster.</p>\n         ',
            ),
          ),
        ]),
        ClusterName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The name of the cluster.</p>\n         '),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampIso8601Schema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The time when the cluster was created.</p>\n         '),
          ),
        ]),
        CurrentVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The current version of the MSK cluster.</p>\n         ',
            ),
          ),
        ]),
        State: v.intersect([
          ClusterStateSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The state of the cluster. The possible states are ACTIVE, CREATING, DELETING, FAILED, HEALING, MAINTENANCE, REBOOTING_BROKER, and UPDATING.</p>\n         ',
            ),
          ),
        ]),
        StateInfo: v.intersect([
          StateInfoSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>State Info for the Amazon MSK cluster.</p>\n         '),
          ),
        ]),
        Tags: v.intersect([
          MapOfStringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Tags attached to the cluster.</p>\n         '),
          ),
        ]),
        Provisioned: v.intersect([
          ProvisionedSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about the provisioned cluster.</p>\n         ',
            ),
          ),
        ]),
        Serverless: v.intersect([
          ServerlessSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about the serverless cluster.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>Returns information about a cluster.</p>\n         '),
  ),
  v.metadata({ ref: 'Cluster' }),
)

export type Cluster = v.InferOutput<typeof ClusterSchema>

export const DescribeClusterV2ResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterInfo: v.intersect([
        ClusterSchema,
        v.pipe(v.any(), v.description('\n            <p>The cluster information.</p>\n         ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeClusterV2Response' }),
)

export type DescribeClusterV2Response = v.InferOutput<typeof DescribeClusterV2ResponseSchema>

export const ErrorInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>A number describing the error programmatically.</p>\n         ',
            ),
          ),
        ]),
        ErrorString: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>An optional field to provide more details about the error.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Returns information about an error state of the cluster.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'ErrorInfo' }),
)

export type ErrorInfo = v.InferOutput<typeof ErrorInfoSchema>

export const ClusterOperationStepInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StepStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The steps current status.</p>\n         '),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>State information about the operation step.</p>\n         '),
  ),
  v.metadata({ ref: 'ClusterOperationStepInfo' }),
)

export type ClusterOperationStepInfo = v.InferOutput<typeof ClusterOperationStepInfoSchema>

export const ClusterOperationStepSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StepInfo: v.intersect([
          ClusterOperationStepInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about the step and its status.</p>\n         ',
            ),
          ),
        ]),
        StepName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('\n            <p>The name of the step.</p>\n         ')),
        ]),
      }),
    ),
    v.description('\n            <p>Step taken during a cluster operation.</p>\n         '),
  ),
  v.metadata({ ref: 'ClusterOperationStep' }),
)

export type ClusterOperationStep = v.InferOutput<typeof ClusterOperationStepSchema>

export const ListOfClusterOperationStepSchema = v.pipe(
  v.array(ClusterOperationStepSchema),
  v.metadata({ ref: '__listOfClusterOperationStep' }),
)

export type ListOfClusterOperationStep = v.InferOutput<typeof ListOfClusterOperationStepSchema>

export const BrokerEBSVolumeInfoSchema = v.pipe(
  v.pipe(
    v.object({
      KafkaBrokerNodeId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The ID of the broker to update.</p>\n         '),
        ),
      ]),
      ProvisionedThroughput: v.optional(
        v.intersect([
          ProvisionedThroughputSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>EBS volume provisioned throughput information.</p>\n         ',
            ),
          ),
        ]),
      ),
      VolumeSizeGB: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Size of the EBS volume to update.</p>\n         '),
          ),
        ]),
      ),
    }),
    v.description(
      '\n            <p>Specifies the EBS volume upgrade information. The broker identifier must be set to the keyword ALL. This means the changes apply to all the brokers in the cluster.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'BrokerEBSVolumeInfo' }),
)

export type BrokerEBSVolumeInfo = v.InferOutput<typeof BrokerEBSVolumeInfoSchema>

export const ListOfBrokerEBSVolumeInfoSchema = v.pipe(
  v.array(BrokerEBSVolumeInfoSchema),
  v.metadata({ ref: '__listOfBrokerEBSVolumeInfo' }),
)

export type ListOfBrokerEBSVolumeInfo = v.InferOutput<typeof ListOfBrokerEBSVolumeInfoSchema>

export const MutableClusterInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BrokerEBSVolumeInfo: v.intersect([
          ListOfBrokerEBSVolumeInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Specifies the size of the EBS volume and the ID of the associated broker.</p>\n         ',
            ),
          ),
        ]),
        ConfigurationInfo: v.intersect([
          ConfigurationInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about the changes in the configuration of the brokers.</p>\n         ',
            ),
          ),
        ]),
        NumberOfBrokerNodes: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
            ),
          ),
        ]),
        EnhancedMonitoring: v.intersect([
          EnhancedMonitoringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Specifies which Apache Kafka metrics Amazon MSK gathers and sends to Amazon CloudWatch for this cluster.</p>\n         ',
            ),
          ),
        ]),
        OpenMonitoring: v.intersect([
          OpenMonitoringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The settings for open monitoring.</p>\n         '),
          ),
        ]),
        KafkaVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The Apache Kafka version.</p>\n            '),
          ),
        ]),
        LoggingInfo: v.intersect([
          LoggingInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>You can configure your MSK cluster to send broker logs to different destination types. This is a container for the configuration details related to broker logs.</p>\n            ',
            ),
          ),
        ]),
        InstanceType: v.intersect([
          StringMin5Max32Schema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about the Amazon MSK broker type.</p>\n            ',
            ),
          ),
        ]),
        ClientAuthentication: v.intersect([
          ClientAuthenticationSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Includes all client authentication information.</p>\n         ',
            ),
          ),
        ]),
        EncryptionInfo: v.intersect([
          EncryptionInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Includes all encryption-related information.</p>\n         ',
            ),
          ),
        ]),
        ConnectivityInfo: v.intersect([
          ConnectivityInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about the broker access configuration.</p>\n         ',
            ),
          ),
        ]),
        StorageMode: v.intersect([
          StorageModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Information about cluster attributes that can be updated via update APIs.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'MutableClusterInfo' }),
)

export type MutableClusterInfo = v.InferOutput<typeof MutableClusterInfoSchema>

export const UserIdentityTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['AWSACCOUNT', 'AWSSERVICE']),
    v.description(
      '\n            <p>The identity type of the requester that calls the API operation.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'UserIdentityType' }),
)

export type UserIdentityType = v.InferOutput<typeof UserIdentityTypeSchema>

export const UserIdentitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          UserIdentityTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The identity type of the requester that calls the API operation.</p>\n         ',
            ),
          ),
        ]),
        PrincipalId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>A unique identifier for the requester that calls the API operation.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Description of the requester that calls the API operation.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'UserIdentity' }),
)

export type UserIdentity = v.InferOutput<typeof UserIdentitySchema>

export const VpcConnectionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        VpcConnectionArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The Amazon Resource Name (ARN) of the VPC connection.</p>\n         ',
            ),
          ),
        ]),
        Owner: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The owner of the VPC Connection.</p>\n         '),
          ),
        ]),
        UserIdentity: v.intersect([
          UserIdentitySchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Description of the requester that calls the API operation.</p>\n         ',
            ),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampIso8601Schema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The time when Amazon MSK creates the VPC Connnection.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>Description of the VPC connection.</p>\n         '),
  ),
  v.metadata({ ref: 'VpcConnectionInfo' }),
)

export type VpcConnectionInfo = v.InferOutput<typeof VpcConnectionInfoSchema>

export const ClusterOperationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ClientRequestId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The ID of the API request that triggered this operation.</p>\n         ',
            ),
          ),
        ]),
        ClusterArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('\n            <p>ARN of the cluster.</p>\n         ')),
        ]),
        CreationTime: v.intersect([
          TimestampIso8601Schema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The time that the operation was created.</p>\n         ',
            ),
          ),
        ]),
        EndTime: v.intersect([
          TimestampIso8601Schema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The time at which the operation finished.</p>\n         ',
            ),
          ),
        ]),
        ErrorInfo: v.intersect([
          ErrorInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Describes the error if the operation fails.</p>\n         ',
            ),
          ),
        ]),
        OperationArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>ARN of the cluster operation.</p>\n         '),
          ),
        ]),
        OperationState: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>State of the cluster operation.</p>\n         '),
          ),
        ]),
        OperationSteps: v.intersect([
          ListOfClusterOperationStepSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Steps completed during the operation.</p>\n         '),
          ),
        ]),
        OperationType: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Type of the cluster operation.</p>\n         '),
          ),
        ]),
        SourceClusterInfo: v.intersect([
          MutableClusterInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about cluster attributes before a cluster is updated.</p>\n         ',
            ),
          ),
        ]),
        TargetClusterInfo: v.intersect([
          MutableClusterInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about cluster attributes after a cluster is updated.</p>\n         ',
            ),
          ),
        ]),
        VpcConnectionInfo: v.intersect([
          VpcConnectionInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Description of the VPC connection for CreateVpcConnection and DeleteVpcConnection operations.</p>\n         ',
            ),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>Returns information about a cluster operation.</p>\n         '),
  ),
  v.metadata({ ref: 'ClusterOperationInfo' }),
)

export type ClusterOperationInfo = v.InferOutput<typeof ClusterOperationInfoSchema>

export const DescribeClusterOperationResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterOperationInfo: v.intersect([
        ClusterOperationInfoSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>Cluster operation information</p>\n         '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeClusterOperationResponse' }),
)

export type DescribeClusterOperationResponse = v.InferOutput<
  typeof DescribeClusterOperationResponseSchema
>

export const ClusterOperationV2ProvisionedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OperationSteps: v.intersect([
          ListOfClusterOperationStepSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Steps completed during the operation.</p>'),
          ),
        ]),
        SourceClusterInfo: v.intersect([
          MutableClusterInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about cluster attributes before a cluster is updated.</p>',
            ),
          ),
        ]),
        TargetClusterInfo: v.intersect([
          MutableClusterInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about cluster attributes after a cluster is updated.</p>',
            ),
          ),
        ]),
        VpcConnectionInfo: v.intersect([
          VpcConnectionInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Description of the VPC connection for CreateVpcConnection and DeleteVpcConnection operations.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Returns information about a provisioned cluster operation.</p>',
    ),
  ),
  v.metadata({ ref: 'ClusterOperationV2Provisioned' }),
)

export type ClusterOperationV2Provisioned = v.InferOutput<
  typeof ClusterOperationV2ProvisionedSchema
>

export const VpcConnectionInfoServerlessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CreationTime: v.intersect([
          TimestampIso8601Schema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The time when Amazon MSK creates the VPC Connnection.</p>',
            ),
          ),
        ]),
        Owner: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('\n            <p>The owner of the VPC Connection.</p>')),
        ]),
        UserIdentity: v.intersect([
          UserIdentitySchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Description of the requester that calls the API operation.</p>',
            ),
          ),
        ]),
        VpcConnectionArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The Amazon Resource Name (ARN) of the VPC connection.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Description of the VPC connection.'),
  ),
  v.metadata({ ref: 'VpcConnectionInfoServerless' }),
)

export type VpcConnectionInfoServerless = v.InferOutput<typeof VpcConnectionInfoServerlessSchema>

export const ClusterOperationV2ServerlessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        VpcConnectionInfo: v.intersect([
          VpcConnectionInfoServerlessSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Description of the VPC connection for CreateVpcConnection and DeleteVpcConnection operations.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>Returns information about a serverless cluster operation.</p>'),
  ),
  v.metadata({ ref: 'ClusterOperationV2Serverless' }),
)

export type ClusterOperationV2Serverless = v.InferOutput<typeof ClusterOperationV2ServerlessSchema>

export const ClusterOperationV2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ClusterArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('\n            <p>ARN of the cluster.</p>')),
        ]),
        ClusterType: v.intersect([
          ClusterTypeSchema,
          v.pipe(v.any(), v.description('\n            <p>Type of the backend cluster.</p>')),
        ]),
        StartTime: v.intersect([
          TimestampIso8601Schema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The time at which operation was started.</p>'),
          ),
        ]),
        EndTime: v.intersect([
          TimestampIso8601Schema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The time at which the operation finished.</p>'),
          ),
        ]),
        ErrorInfo: v.intersect([
          ErrorInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>If cluster operation failed from an error, it describes the error.</p>',
            ),
          ),
        ]),
        OperationArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('\n            <p>ARN of the cluster operation.</p>')),
        ]),
        OperationState: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('\n            <p>State of the cluster operation.</p>')),
        ]),
        OperationType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('\n            <p>Type of the cluster operation.</p>')),
        ]),
        Provisioned: v.intersect([
          ClusterOperationV2ProvisionedSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Properties of a provisioned cluster.</p>'),
          ),
        ]),
        Serverless: v.intersect([
          ClusterOperationV2ServerlessSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Properties of a serverless cluster.</p>'),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>Returns information about a cluster operation.</p>'),
  ),
  v.metadata({ ref: 'ClusterOperationV2' }),
)

export type ClusterOperationV2 = v.InferOutput<typeof ClusterOperationV2Schema>

export const DescribeClusterOperationV2ResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterOperationInfo: v.intersect([
        ClusterOperationV2Schema,
        v.pipe(v.any(), v.description('\n            <p>Cluster operation information</p>')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeClusterOperationV2Response' }),
)

export type DescribeClusterOperationV2Response = v.InferOutput<
  typeof DescribeClusterOperationV2ResponseSchema
>

export const DescribeConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The time when the configuration was created.</p>\n         ',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The description of the configuration.</p>\n         '),
        ),
      ]),
      KafkaVersions: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
          ),
        ),
      ]),
      LatestRevision: v.intersect([
        ConfigurationRevisionSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>Latest revision of the configuration.</p>\n         '),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The name of the configuration.</p>\n         '),
        ),
      ]),
      State: v.intersect([
        ConfigurationStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeConfigurationResponse' }),
)

export type DescribeConfigurationResponse = v.InferOutput<
  typeof DescribeConfigurationResponseSchema
>

export const BlobSchema = v.pipe(v.string(), v.metadata({ ref: '__blob' }))

export type Blob = v.InferOutput<typeof BlobSchema>

export const DescribeConfigurationRevisionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The time when the configuration was created.</p>\n         ',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The description of the configuration.</p>\n         '),
        ),
      ]),
      Revision: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('\n            <p>The revision number.</p>\n         ')),
      ]),
      ServerProperties: v.intersect([
        BlobSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeConfigurationRevisionResponse' }),
)

export type DescribeConfigurationRevisionResponse = v.InferOutput<
  typeof DescribeConfigurationRevisionResponseSchema
>

export const DescribeVpcConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      VpcConnectionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies a MSK VPC connection.</p>\n   ',
          ),
        ),
      ]),
      TargetClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) that uniquely identifies an MSK cluster.</p>\n   ',
          ),
        ),
      ]),
      State: v.intersect([
        VpcConnectionStateSchema,
        v.pipe(v.any(), v.description('\n            <p>The state of VPC connection.</p>\n   ')),
      ]),
      Authentication: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The authentication type of VPC connection.</p>\n   '),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The VPC Id for the VPC connection.</p>\n   '),
        ),
      ]),
      Subnets: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The list of subnets for the VPC connection.</p>\n   '),
        ),
      ]),
      SecurityGroups: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The list of security groups for the VPC connection.</p>\n   ',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The creation time of the VPC connection.</p>\n   '),
        ),
      ]),
      Tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>A map of tags for the VPC connection.</p>\n         '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeVpcConnectionResponse' }),
)

export type DescribeVpcConnectionResponse = v.InferOutput<
  typeof DescribeVpcConnectionResponseSchema
>

export const BatchDisassociateScramSecretResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          ),
        ),
      ]),
      UnprocessedScramSecrets: v.intersect([
        ListOfUnprocessedScramSecretSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>List of errors when disassociating secrets to cluster.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchDisassociateScramSecretResponse' }),
)

export type BatchDisassociateScramSecretResponse = v.InferOutput<
  typeof BatchDisassociateScramSecretResponseSchema
>

export const GetBootstrapBrokersResponseSchema = v.pipe(
  v.partial(
    v.object({
      BootstrapBrokerString: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>A string containing one or more hostname:port pairs.</p>\n         ',
          ),
        ),
      ]),
      BootstrapBrokerStringTls: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>A string containing one or more DNS names (or IP) and TLS port pairs.</p>\n         ',
          ),
        ),
      ]),
      BootstrapBrokerStringSaslScram: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>A string containing one or more DNS names (or IP) and Sasl Scram port pairs.</p>\n         ',
          ),
        ),
      ]),
      BootstrapBrokerStringSaslIam: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>A string that contains one or more DNS names (or IP addresses) and SASL IAM port pairs.</p>\n         ',
          ),
        ),
      ]),
      BootstrapBrokerStringPublicTls: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>A string containing one or more DNS names (or IP) and TLS port pairs.</p>\n         ',
          ),
        ),
      ]),
      BootstrapBrokerStringPublicSaslScram: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>A string containing one or more DNS names (or IP) and Sasl Scram port pairs.</p>\n         ',
          ),
        ),
      ]),
      BootstrapBrokerStringPublicSaslIam: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>A string that contains one or more DNS names (or IP addresses) and SASL IAM port pairs.</p>\n         ',
          ),
        ),
      ]),
      BootstrapBrokerStringVpcConnectivityTls: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>A string containing one or more DNS names (or IP) and TLS port pairs for VPC connectivity.</p>\n         ',
          ),
        ),
      ]),
      BootstrapBrokerStringVpcConnectivitySaslScram: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>A string containing one or more DNS names (or IP) and SASL/SCRAM port pairs for VPC connectivity.</p>\n         ',
          ),
        ),
      ]),
      BootstrapBrokerStringVpcConnectivitySaslIam: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>A string containing one or more DNS names (or IP) and SASL/IAM port pairs for VPC connectivity.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBootstrapBrokersResponse' }),
)

export type GetBootstrapBrokersResponse = v.InferOutput<typeof GetBootstrapBrokersResponseSchema>

export const CompatibleKafkaVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SourceVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>An Apache Kafka version.</p>\n            '),
          ),
        ]),
        TargetVersions: v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>A list of Apache Kafka versions.</p>\n            '),
          ),
        ]),
      }),
    ),
    v.description(
      '\n            <p>Contains source Apache Kafka versions and compatible target Apache Kafka versions.</p>\n        ',
    ),
  ),
  v.metadata({ ref: 'CompatibleKafkaVersion' }),
)

export type CompatibleKafkaVersion = v.InferOutput<typeof CompatibleKafkaVersionSchema>

export const ListOfCompatibleKafkaVersionSchema = v.pipe(
  v.array(CompatibleKafkaVersionSchema),
  v.metadata({ ref: '__listOfCompatibleKafkaVersion' }),
)

export type ListOfCompatibleKafkaVersion = v.InferOutput<typeof ListOfCompatibleKafkaVersionSchema>

export const GetCompatibleKafkaVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      CompatibleKafkaVersions: v.intersect([
        ListOfCompatibleKafkaVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>A list of CompatibleKafkaVersion objects.</p>\n            ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCompatibleKafkaVersionsResponse' }),
)

export type GetCompatibleKafkaVersionsResponse = v.InferOutput<
  typeof GetCompatibleKafkaVersionsResponseSchema
>

export const GetClusterPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      CurrentVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The version of cluster policy.</p>\n            '),
        ),
      ]),
      Policy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('\n            <p>The cluster policy.</p>\n            ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetClusterPolicyResponse' }),
)

export type GetClusterPolicyResponse = v.InferOutput<typeof GetClusterPolicyResponseSchema>

export const ListOfClusterOperationInfoSchema = v.pipe(
  v.array(ClusterOperationInfoSchema),
  v.metadata({ ref: '__listOfClusterOperationInfo' }),
)

export type ListOfClusterOperationInfo = v.InferOutput<typeof ListOfClusterOperationInfoSchema>

export const ListClusterOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterOperationInfoList: v.intersect([
        ListOfClusterOperationInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>An array of cluster operation information objects.</p>\n         ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>If the response of ListClusterOperations is truncated, it returns a NextToken in the response. This Nexttoken should be sent in the subsequent request to ListClusterOperations.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListClusterOperationsResponse' }),
)

export type ListClusterOperationsResponse = v.InferOutput<
  typeof ListClusterOperationsResponseSchema
>

export const ClusterOperationV2SummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ClusterArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('\n            <p>ARN of the cluster.</p>')),
        ]),
        ClusterType: v.intersect([
          ClusterTypeSchema,
          v.pipe(v.any(), v.description('\n            <p>Type of the backend cluster.</p>')),
        ]),
        StartTime: v.intersect([
          TimestampIso8601Schema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The time at which operation was started.</p>'),
          ),
        ]),
        EndTime: v.intersect([
          TimestampIso8601Schema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The time at which the operation finished.</p>'),
          ),
        ]),
        OperationArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('\n            <p>ARN of the cluster operation.</p>')),
        ]),
        OperationState: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('\n            <p>State of the cluster operation.</p>')),
        ]),
        OperationType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('\n            <p>Type of the cluster operation.</p>')),
        ]),
      }),
    ),
    v.description('\n            <p>Returns information about a cluster operation.</p>'),
  ),
  v.metadata({ ref: 'ClusterOperationV2Summary' }),
)

export type ClusterOperationV2Summary = v.InferOutput<typeof ClusterOperationV2SummarySchema>

export const ListOfClusterOperationV2SummarySchema = v.pipe(
  v.array(ClusterOperationV2SummarySchema),
  v.metadata({ ref: '__listOfClusterOperationV2Summary' }),
)

export type ListOfClusterOperationV2Summary = v.InferOutput<
  typeof ListOfClusterOperationV2SummarySchema
>

export const ListClusterOperationsV2ResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterOperationInfoList: v.intersect([
        ListOfClusterOperationV2SummarySchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>An array of cluster operation information objects.</p>'),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>If the response of ListClusterOperationsV2 is truncated, it returns a NextToken in the response. This NextToken should be sent in the subsequent request to ListClusterOperationsV2.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListClusterOperationsV2Response' }),
)

export type ListClusterOperationsV2Response = v.InferOutput<
  typeof ListClusterOperationsV2ResponseSchema
>

export const ListOfClusterInfoSchema = v.pipe(
  v.array(ClusterInfoSchema),
  v.metadata({ ref: '__listOfClusterInfo' }),
)

export type ListOfClusterInfo = v.InferOutput<typeof ListOfClusterInfoSchema>

export const ListClustersResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterInfoList: v.intersect([
        ListOfClusterInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Information on each of the MSK clusters in the response.</p>\n         ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The paginated results marker. When the result of a ListClusters operation is truncated, the call returns NextToken in the response. \n               To get another batch of clusters, provide this token in your next request.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListClustersResponse' }),
)

export type ListClustersResponse = v.InferOutput<typeof ListClustersResponseSchema>

export const ListOfClusterSchema = v.pipe(
  v.array(ClusterSchema),
  v.metadata({ ref: '__listOfCluster' }),
)

export type ListOfCluster = v.InferOutput<typeof ListOfClusterSchema>

export const ListClustersV2ResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterInfoList: v.intersect([
        ListOfClusterSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Information on each of the MSK clusters in the response.</p>\n         ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The paginated results marker. When the result of a ListClusters operation is truncated, the call returns NextToken in the response. \n               To get another batch of clusters, provide this token in your next request.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListClustersV2Response' }),
)

export type ListClustersV2Response = v.InferOutput<typeof ListClustersV2ResponseSchema>

export const ListOfConfigurationRevisionSchema = v.pipe(
  v.array(ConfigurationRevisionSchema),
  v.metadata({ ref: '__listOfConfigurationRevision' }),
)

export type ListOfConfigurationRevision = v.InferOutput<typeof ListOfConfigurationRevisionSchema>

export const ListConfigurationRevisionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('\n            <p>Paginated results marker.</p>\n         ')),
      ]),
      Revisions: v.intersect([
        ListOfConfigurationRevisionSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>List of ConfigurationRevision objects.</p>\n         '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListConfigurationRevisionsResponse' }),
)

export type ListConfigurationRevisionsResponse = v.InferOutput<
  typeof ListConfigurationRevisionsResponseSchema
>

export const ConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The time when the configuration was created.</p>\n         ',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The description of the configuration.</p>\n         '),
        ),
      ]),
      KafkaVersions: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>An array of the versions of Apache Kafka with which you can use this MSK configuration. You can use this configuration for an MSK cluster only if the Apache Kafka version specified for the cluster appears in this array.</p>\n         ',
          ),
        ),
      ]),
      LatestRevision: v.intersect([
        ConfigurationRevisionSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>Latest revision of the configuration.</p>\n         '),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The name of the configuration.</p>\n         '),
        ),
      ]),
      State: v.intersect([
        ConfigurationStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The state of the configuration. The possible states are ACTIVE, DELETING, and DELETE_FAILED. </p>\n         ',
          ),
        ),
      ]),
    }),
    v.description('\n            <p>Represents an MSK Configuration.</p>\n         '),
  ),
  v.metadata({ ref: 'Configuration' }),
)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const ListOfConfigurationSchema = v.pipe(
  v.array(ConfigurationSchema),
  v.metadata({ ref: '__listOfConfiguration' }),
)

export type ListOfConfiguration = v.InferOutput<typeof ListOfConfigurationSchema>

export const ListConfigurationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Configurations: v.intersect([
        ListOfConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>An array of MSK configurations.</p>\n         '),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The paginated results marker. When the result of a ListConfigurations operation is truncated, the call returns NextToken in the response. \n               To get another batch of configurations, provide this token in your next request.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListConfigurationsResponse' }),
)

export type ListConfigurationsResponse = v.InferOutput<typeof ListConfigurationsResponseSchema>

export const KafkaVersionStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'DEPRECATED']),
  v.metadata({ ref: 'KafkaVersionStatus' }),
)

export type KafkaVersionStatus = v.InferOutput<typeof KafkaVersionStatusSchema>

export const KafkaVersionSchema = v.pipe(
  v.partial(
    v.object({
      Version: v.intersect([StringSchema, v.any()]),
      Status: v.intersect([KafkaVersionStatusSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'KafkaVersion' }),
)

export type KafkaVersion = v.InferOutput<typeof KafkaVersionSchema>

export const ListOfKafkaVersionSchema = v.pipe(
  v.array(KafkaVersionSchema),
  v.metadata({ ref: '__listOfKafkaVersion' }),
)

export type ListOfKafkaVersion = v.InferOutput<typeof ListOfKafkaVersionSchema>

export const ListKafkaVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      KafkaVersions: v.intersect([ListOfKafkaVersionSchema, v.any()]),
      NextToken: v.intersect([StringSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'ListKafkaVersionsResponse' }),
)

export type ListKafkaVersionsResponse = v.InferOutput<typeof ListKafkaVersionsResponseSchema>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: '__double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const BrokerNodeInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AttachedENIId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The attached elastic network interface of the broker.</p>\n         ',
            ),
          ),
        ]),
        BrokerId: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('\n            <p>The ID of the broker.</p>\n         ')),
        ]),
        ClientSubnet: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The client subnet to which this broker node belongs.</p>\n         ',
            ),
          ),
        ]),
        ClientVpcIpAddress: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The virtual private cloud (VPC) of the client.</p>\n         ',
            ),
          ),
        ]),
        CurrentBrokerSoftwareInfo: v.intersect([
          BrokerSoftwareInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about the version of software currently deployed on the Apache Kafka brokers in the cluster.</p>\n         ',
            ),
          ),
        ]),
        Endpoints: v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Endpoints for accessing the broker.</p>\n         '),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>BrokerNodeInfo</p>\n         '),
  ),
  v.metadata({ ref: 'BrokerNodeInfo' }),
)

export type BrokerNodeInfo = v.InferOutput<typeof BrokerNodeInfoSchema>

export const NodeTypeSchema = v.pipe(
  v.pipe(
    v.literal('BROKER'),
    v.description('\n            <p>The broker or Zookeeper node.</p>\n         '),
  ),
  v.metadata({ ref: 'NodeType' }),
)

export type NodeType = v.InferOutput<typeof NodeTypeSchema>

export const ZookeeperNodeInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AttachedENIId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The attached elastic network interface of the broker.</p>\n         ',
            ),
          ),
        ]),
        ClientVpcIpAddress: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The virtual private cloud (VPC) IP address of the client.</p>\n         ',
            ),
          ),
        ]),
        Endpoints: v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Endpoints for accessing the ZooKeeper.</p>\n         '),
          ),
        ]),
        ZookeeperId: v.intersect([
          DoubleSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The role-specific ID for Zookeeper.</p>\n         '),
          ),
        ]),
        ZookeeperVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The version of Zookeeper.</p>\n         '),
          ),
        ]),
      }),
    ),
    v.description('\n            <p>Zookeeper node information.</p>\n         '),
  ),
  v.metadata({ ref: 'ZookeeperNodeInfo' }),
)

export type ZookeeperNodeInfo = v.InferOutput<typeof ZookeeperNodeInfoSchema>

export const NodeInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AddedToClusterTime: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('\n            <p>The start time.</p>\n         ')),
        ]),
        BrokerNodeInfo: v.intersect([
          BrokerNodeInfoSchema,
          v.pipe(v.any(), v.description('\n            <p>The broker node info.</p>\n         ')),
        ]),
        InstanceType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('\n            <p>The instance type.</p>\n         ')),
        ]),
        NodeARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The Amazon Resource Name (ARN) of the node.</p>\n         ',
            ),
          ),
        ]),
        NodeType: v.intersect([
          NodeTypeSchema,
          v.pipe(v.any(), v.description('\n            <p>The node type.</p>\n         ')),
        ]),
        ZookeeperNodeInfo: v.intersect([
          ZookeeperNodeInfoSchema,
          v.pipe(v.any(), v.description('\n            <p>The ZookeeperNodeInfo.</p>\n         ')),
        ]),
      }),
    ),
    v.description('\n            <p>The node information object.</p>\n         '),
  ),
  v.metadata({ ref: 'NodeInfo' }),
)

export type NodeInfo = v.InferOutput<typeof NodeInfoSchema>

export const ListOfNodeInfoSchema = v.pipe(
  v.array(NodeInfoSchema),
  v.metadata({ ref: '__listOfNodeInfo' }),
)

export type ListOfNodeInfo = v.InferOutput<typeof ListOfNodeInfoSchema>

export const ListNodesResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The paginated results marker. When the result of a ListNodes operation is truncated, the call returns NextToken in the response. \n               To get another batch of nodes, provide this token in your next request.</p>\n         ',
          ),
        ),
      ]),
      NodeInfoList: v.intersect([
        ListOfNodeInfoSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>List containing a NodeInfo object.</p>\n         '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListNodesResponse' }),
)

export type ListNodesResponse = v.InferOutput<typeof ListNodesResponseSchema>

export const ListScramSecretsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('\n            <p>Paginated results marker.</p>\n         ')),
      ]),
      SecretArnList: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The list of scram secrets associated with the cluster.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListScramSecretsResponse' }),
)

export type ListScramSecretsResponse = v.InferOutput<typeof ListScramSecretsResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The key-value pair for the resource tag.</p>\n         '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ClientVpcConnectionSchema = v.pipe(
  v.pipe(
    v.object({
      Authentication: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about the auth scheme of Vpc Connection.</p>\n         ',
            ),
          ),
        ]),
      ),
      CreationTime: v.optional(
        v.intersect([
          TimestampIso8601Schema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Creation time of the Vpc Connection.</p>\n         '),
          ),
        ]),
      ),
      State: v.optional(
        v.intersect([
          VpcConnectionStateSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>State of the Vpc Connection.</p>\n         '),
          ),
        ]),
      ),
      VpcConnectionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The ARN that identifies the Vpc Connection.</p>\n         ',
          ),
        ),
      ]),
      Owner: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The Owner of the Vpc Connection.</p>\n         '),
          ),
        ]),
      ),
    }),
    v.description('\n            <p>The client VPC connection object.</p>\n         '),
  ),
  v.metadata({ ref: 'ClientVpcConnection' }),
)

export type ClientVpcConnection = v.InferOutput<typeof ClientVpcConnectionSchema>

export const ListOfClientVpcConnectionSchema = v.pipe(
  v.array(ClientVpcConnectionSchema),
  v.metadata({ ref: '__listOfClientVpcConnection' }),
)

export type ListOfClientVpcConnection = v.InferOutput<typeof ListOfClientVpcConnectionSchema>

export const ListClientVpcConnectionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClientVpcConnections: v.intersect([
        ListOfClientVpcConnectionSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>List of client VPC connections.</p>\n         '),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The paginated results marker. When the result of a ListClientVpcConnections operation is truncated, the call returns NextToken in the response. \n               To get another batch of configurations, provide this token in your next request.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListClientVpcConnectionsResponse' }),
)

export type ListClientVpcConnectionsResponse = v.InferOutput<
  typeof ListClientVpcConnectionsResponseSchema
>

export const VpcConnectionSchema = v.pipe(
  v.pipe(
    v.object({
      VpcConnectionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The ARN that identifies the Vpc Connection.</p>\n         ',
          ),
        ),
      ]),
      TargetClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The ARN that identifies the Cluster which the Vpc Connection belongs to.</p>\n         ',
          ),
        ),
      ]),
      CreationTime: v.optional(
        v.intersect([
          TimestampIso8601Schema,
          v.pipe(
            v.any(),
            v.description('\n            <p>Creation time of the Vpc Connection.</p>\n         '),
          ),
        ]),
      ),
      Authentication: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Information about the auth scheme of Vpc Connection.</p>\n         ',
            ),
          ),
        ]),
      ),
      VpcId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>The vpcId that belongs to the Vpc Connection.</p>\n         ',
            ),
          ),
        ]),
      ),
      State: v.optional(
        v.intersect([
          VpcConnectionStateSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>State of the Vpc Connection.</p>\n         '),
          ),
        ]),
      ),
    }),
    v.description('\n            <p>The VPC connection object.</p>\n         '),
  ),
  v.metadata({ ref: 'VpcConnection' }),
)

export type VpcConnection = v.InferOutput<typeof VpcConnectionSchema>

export const ListOfVpcConnectionSchema = v.pipe(
  v.array(VpcConnectionSchema),
  v.metadata({ ref: '__listOfVpcConnection' }),
)

export type ListOfVpcConnection = v.InferOutput<typeof ListOfVpcConnectionSchema>

export const ListVpcConnectionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      VpcConnections: v.intersect([
        ListOfVpcConnectionSchema,
        v.pipe(v.any(), v.description('\n            <p>List of VPC connections.</p>\n         ')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The paginated results marker. When the result of a ListClientVpcConnections operation is truncated, the call returns NextToken in the response. \n               To get another batch of configurations, provide this token in your next request.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListVpcConnectionsResponse' }),
)

export type ListVpcConnectionsResponse = v.InferOutput<typeof ListVpcConnectionsResponseSchema>

export const RejectClientVpcConnectionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RejectClientVpcConnectionResponse' }),
)

export type RejectClientVpcConnectionResponse = v.InferOutput<
  typeof RejectClientVpcConnectionResponseSchema
>

export const PutClusterPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      CurrentVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('\n            <p>The policy version.</p>\n         ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutClusterPolicyResponse' }),
)

export type PutClusterPolicyResponse = v.InferOutput<typeof PutClusterPolicyResponseSchema>

export const RebootBrokerResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          ),
        ),
      ]),
      ClusterOperationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'RebootBrokerResponse' }),
)

export type RebootBrokerResponse = v.InferOutput<typeof RebootBrokerResponseSchema>

export const UpdateBrokerCountResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          ),
        ),
      ]),
      ClusterOperationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBrokerCountResponse' }),
)

export type UpdateBrokerCountResponse = v.InferOutput<typeof UpdateBrokerCountResponseSchema>

export const UpdateBrokerTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          ),
        ),
      ]),
      ClusterOperationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBrokerTypeResponse' }),
)

export type UpdateBrokerTypeResponse = v.InferOutput<typeof UpdateBrokerTypeResponseSchema>

export const UpdateBrokerStorageResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          ),
        ),
      ]),
      ClusterOperationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBrokerStorageResponse' }),
)

export type UpdateBrokerStorageResponse = v.InferOutput<typeof UpdateBrokerStorageResponseSchema>

export const UpdateConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the configuration.</p>\n         ',
          ),
        ),
      ]),
      LatestRevision: v.intersect([
        ConfigurationRevisionSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>Latest revision of the configuration.</p>\n         '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateConfigurationResponse' }),
)

export type UpdateConfigurationResponse = v.InferOutput<typeof UpdateConfigurationResponseSchema>

export const UpdateConnectivityResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          ),
        ),
      ]),
      ClusterOperationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateConnectivityResponse' }),
)

export type UpdateConnectivityResponse = v.InferOutput<typeof UpdateConnectivityResponseSchema>

export const UpdateClusterConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          ),
        ),
      ]),
      ClusterOperationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateClusterConfigurationResponse' }),
)

export type UpdateClusterConfigurationResponse = v.InferOutput<
  typeof UpdateClusterConfigurationResponseSchema
>

export const UpdateClusterKafkaVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n            ',
          ),
        ),
      ]),
      ClusterOperationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n            ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateClusterKafkaVersionResponse' }),
)

export type UpdateClusterKafkaVersionResponse = v.InferOutput<
  typeof UpdateClusterKafkaVersionResponseSchema
>

export const UpdateMonitoringResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          ),
        ),
      ]),
      ClusterOperationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateMonitoringResponse' }),
)

export type UpdateMonitoringResponse = v.InferOutput<typeof UpdateMonitoringResponseSchema>

export const UpdateSecurityResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          ),
        ),
      ]),
      ClusterOperationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSecurityResponse' }),
)

export type UpdateSecurityResponse = v.InferOutput<typeof UpdateSecurityResponseSchema>

export const UpdateStorageResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster.</p>\n         ',
          ),
        ),
      ]),
      ClusterOperationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Amazon Resource Name (ARN) of the cluster operation.</p>\n         ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateStorageResponse' }),
)

export type UpdateStorageResponse = v.InferOutput<typeof UpdateStorageResponseSchema>

export const BatchAssociateScramSecretRequestSchema = v.pipe(
  v.pipe(
    v.object({
      SecretArnList: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         '),
        ),
      ]),
    }),
    v.description('\n            <p>Associates sasl scram secrets to cluster.</p>\n         '),
  ),
  v.metadata({ ref: 'BatchAssociateScramSecretRequest' }),
)

export type BatchAssociateScramSecretRequest = v.InferOutput<
  typeof BatchAssociateScramSecretRequestSchema
>

export const ProvisionedRequestSchema = v.pipe(
  v.pipe(
    v.object({
      BrokerNodeGroupInfo: v.intersect([
        BrokerNodeGroupInfoSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>Information about the brokers.</p>\n         '),
        ),
      ]),
      ClientAuthentication: v.optional(
        v.intersect([
          ClientAuthenticationSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Includes all client authentication information.</p>\n         ',
            ),
          ),
        ]),
      ),
      ConfigurationInfo: v.optional(
        v.intersect([
          ConfigurationInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Represents the configuration that you want Amazon MSK to use for the brokers in a cluster.</p>\n         ',
            ),
          ),
        ]),
      ),
      EncryptionInfo: v.optional(
        v.intersect([
          EncryptionInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Includes all encryption-related information.</p>\n         ',
            ),
          ),
        ]),
      ),
      EnhancedMonitoring: v.optional(
        v.intersect([
          EnhancedMonitoringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
            ),
          ),
        ]),
      ),
      OpenMonitoring: v.optional(
        v.intersect([
          OpenMonitoringInfoSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The settings for open monitoring.</p>\n         '),
          ),
        ]),
      ),
      KafkaVersion: v.intersect([
        StringMin1Max128Schema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The Apache Kafka version that you want for the cluster.</p>\n         ',
          ),
        ),
      ]),
      LoggingInfo: v.optional(
        v.intersect([
          LoggingInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Log delivery information for the cluster.</p>\n         ',
            ),
          ),
        ]),
      ),
      NumberOfBrokerNodes: v.intersect([
        IntegerMin1Max15Schema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
          ),
        ),
      ]),
      StorageMode: v.optional(
        v.intersect([
          StorageModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
            ),
          ),
        ]),
      ),
    }),
    v.description('\n            <p>Provisioned cluster request.</p>\n         '),
  ),
  v.metadata({ ref: 'ProvisionedRequest' }),
)

export type ProvisionedRequest = v.InferOutput<typeof ProvisionedRequestSchema>

export const ServerlessRequestSchema = v.pipe(
  v.pipe(
    v.object({
      VpcConfigs: v.intersect([
        ListOfVpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
          ),
        ),
      ]),
      ClientAuthentication: v.optional(
        v.intersect([
          ServerlessClientAuthenticationSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Includes all client authentication information.</p>\n         ',
            ),
          ),
        ]),
      ),
    }),
    v.description('\n            <p>Serverless cluster request.</p>\n         '),
  ),
  v.metadata({ ref: 'ServerlessRequest' }),
)

export type ServerlessRequest = v.InferOutput<typeof ServerlessRequestSchema>

export const StringMin1Max64Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: '__stringMin1Max64' }),
)

export type StringMin1Max64 = v.InferOutput<typeof StringMin1Max64Schema>

export const CreateClusterV2RequestSchema = v.pipe(
  v.object({
    ClusterName: v.intersect([
      StringMin1Max64Schema,
      v.pipe(v.any(), v.description('\n            <p>The name of the cluster.</p>\n         ')),
    ]),
    Tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>A map of tags that you want the cluster to have.</p>\n         ',
          ),
        ),
      ]),
    ),
    Provisioned: v.optional(
      v.intersect([
        ProvisionedRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Information about the provisioned cluster.</p>\n         ',
          ),
        ),
      ]),
    ),
    Serverless: v.optional(
      v.intersect([
        ServerlessRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Information about the serverless cluster.</p>\n         ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateClusterV2Request' }),
)

export type CreateClusterV2Request = v.InferOutput<typeof CreateClusterV2RequestSchema>

export const CreateClusterRequestSchema = v.pipe(
  v.object({
    BrokerNodeGroupInfo: v.intersect([
      BrokerNodeGroupInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          '\n            <p>Information about the broker nodes in the cluster.</p>\n         ',
        ),
      ),
    ]),
    ClientAuthentication: v.optional(
      v.intersect([
        ClientAuthenticationSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Includes all client authentication related information.</p>\n         ',
          ),
        ),
      ]),
    ),
    ClusterName: v.intersect([
      StringMin1Max64Schema,
      v.pipe(v.any(), v.description('\n            <p>The name of the cluster.</p>\n         ')),
    ]),
    ConfigurationInfo: v.optional(
      v.intersect([
        ConfigurationInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Represents the configuration that you want MSK to use for the brokers in a cluster.</p>\n         ',
          ),
        ),
      ]),
    ),
    EncryptionInfo: v.optional(
      v.intersect([
        EncryptionInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Includes all encryption-related information.</p>\n         ',
          ),
        ),
      ]),
    ),
    EnhancedMonitoring: v.optional(
      v.intersect([
        EnhancedMonitoringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
          ),
        ),
      ]),
    ),
    OpenMonitoring: v.optional(
      v.intersect([
        OpenMonitoringInfoSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The settings for open monitoring.</p>\n         '),
        ),
      ]),
    ),
    KafkaVersion: v.intersect([
      StringMin1Max128Schema,
      v.pipe(
        v.any(),
        v.description('\n            <p>The version of Apache Kafka.</p>\n         '),
      ),
    ]),
    LoggingInfo: v.optional(v.intersect([LoggingInfoSchema, v.any()])),
    NumberOfBrokerNodes: v.intersect([
      IntegerMin1Max15Schema,
      v.pipe(
        v.any(),
        v.description('\n            <p>The number of broker nodes in the cluster.</p>\n         '),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>Create tags when creating the cluster.</p>\n         '),
        ),
      ]),
    ),
    StorageMode: v.optional(
      v.intersect([
        StorageModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateClusterRequest' }),
)

export type CreateClusterRequest = v.InferOutput<typeof CreateClusterRequestSchema>

export const CreateConfigurationRequestSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>The description of the configuration.</p>\n         '),
        ),
      ]),
    ),
    KafkaVersions: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('\n            <p>The name of the configuration.</p>\n         '),
      ),
    ]),
    ServerProperties: v.intersect([
      BlobSchema,
      v.pipe(
        v.any(),
        v.description(
          '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateConfigurationRequest' }),
)

export type CreateConfigurationRequest = v.InferOutput<typeof CreateConfigurationRequestSchema>

export const CreateVpcConnectionRequestSchema = v.pipe(
  v.object({
    TargetClusterArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '\n            <p>The cluster Amazon Resource Name (ARN) for the VPC connection.</p>\n         ',
        ),
      ),
    ]),
    Authentication: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('\n            <p>The authentication type of VPC connection.</p>\n         '),
      ),
    ]),
    VpcId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('\n            <p>The VPC ID of VPC connection.</p>\n         '),
      ),
    ]),
    ClientSubnets: v.intersect([
      ListOfStringSchema,
      v.pipe(v.any(), v.description('\n            <p>The list of client subnets.</p>\n         ')),
    ]),
    SecurityGroups: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description('\n            <p>The list of security groups.</p>\n         '),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>A map of tags for the VPC connection.</p>\n         '),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateVpcConnectionRequest' }),
)

export type CreateVpcConnectionRequest = v.InferOutput<typeof CreateVpcConnectionRequestSchema>

export const DeleteClusterRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteClusterRequest' }),
)

export type DeleteClusterRequest = v.InferOutput<typeof DeleteClusterRequestSchema>

export const DeleteClusterPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteClusterPolicyRequest' }),
)

export type DeleteClusterPolicyRequest = v.InferOutput<typeof DeleteClusterPolicyRequestSchema>

export const DeleteConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteConfigurationRequest' }),
)

export type DeleteConfigurationRequest = v.InferOutput<typeof DeleteConfigurationRequestSchema>

export const DeleteVpcConnectionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteVpcConnectionRequest' }),
)

export type DeleteVpcConnectionRequest = v.InferOutput<typeof DeleteVpcConnectionRequestSchema>

export const DescribeClusterOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeClusterOperationRequest' }),
)

export type DescribeClusterOperationRequest = v.InferOutput<
  typeof DescribeClusterOperationRequestSchema
>

export const DescribeClusterOperationV2RequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeClusterOperationV2Request' }),
)

export type DescribeClusterOperationV2Request = v.InferOutput<
  typeof DescribeClusterOperationV2RequestSchema
>

export const DescribeClusterRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeClusterRequest' }),
)

export type DescribeClusterRequest = v.InferOutput<typeof DescribeClusterRequestSchema>

export const DescribeClusterV2RequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeClusterV2Request' }),
)

export type DescribeClusterV2Request = v.InferOutput<typeof DescribeClusterV2RequestSchema>

export const DescribeConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeConfigurationRequest' }),
)

export type DescribeConfigurationRequest = v.InferOutput<typeof DescribeConfigurationRequestSchema>

export const DescribeConfigurationRevisionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeConfigurationRevisionRequest' }),
)

export type DescribeConfigurationRevisionRequest = v.InferOutput<
  typeof DescribeConfigurationRevisionRequestSchema
>

export const DescribeVpcConnectionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeVpcConnectionRequest' }),
)

export type DescribeVpcConnectionRequest = v.InferOutput<typeof DescribeVpcConnectionRequestSchema>

export const BatchDisassociateScramSecretRequestSchema = v.pipe(
  v.pipe(
    v.object({
      SecretArnList: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         '),
        ),
      ]),
    }),
    v.description('\n            <p>Disassociates sasl scram secrets to cluster.</p>\n         '),
  ),
  v.metadata({ ref: 'BatchDisassociateScramSecretRequest' }),
)

export type BatchDisassociateScramSecretRequest = v.InferOutput<
  typeof BatchDisassociateScramSecretRequestSchema
>

export const GetBootstrapBrokersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetBootstrapBrokersRequest' }),
)

export type GetBootstrapBrokersRequest = v.InferOutput<typeof GetBootstrapBrokersRequestSchema>

export const GetCompatibleKafkaVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCompatibleKafkaVersionsRequest' }),
)

export type GetCompatibleKafkaVersionsRequest = v.InferOutput<
  typeof GetCompatibleKafkaVersionsRequestSchema
>

export const GetClusterPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetClusterPolicyRequest' }),
)

export type GetClusterPolicyRequest = v.InferOutput<typeof GetClusterPolicyRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListClusterOperationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListClusterOperationsRequest' }),
)

export type ListClusterOperationsRequest = v.InferOutput<typeof ListClusterOperationsRequestSchema>

export const ListClusterOperationsV2RequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListClusterOperationsV2Request' }),
)

export type ListClusterOperationsV2Request = v.InferOutput<
  typeof ListClusterOperationsV2RequestSchema
>

export const ListClustersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListClustersRequest' }),
)

export type ListClustersRequest = v.InferOutput<typeof ListClustersRequestSchema>

export const ListClustersV2RequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListClustersV2Request' }),
)

export type ListClustersV2Request = v.InferOutput<typeof ListClustersV2RequestSchema>

export const ListConfigurationRevisionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListConfigurationRevisionsRequest' }),
)

export type ListConfigurationRevisionsRequest = v.InferOutput<
  typeof ListConfigurationRevisionsRequestSchema
>

export const ListConfigurationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListConfigurationsRequest' }),
)

export type ListConfigurationsRequest = v.InferOutput<typeof ListConfigurationsRequestSchema>

export const ListKafkaVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListKafkaVersionsRequest' }),
)

export type ListKafkaVersionsRequest = v.InferOutput<typeof ListKafkaVersionsRequestSchema>

export const ListNodesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListNodesRequest' }),
)

export type ListNodesRequest = v.InferOutput<typeof ListNodesRequestSchema>

export const ListScramSecretsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListScramSecretsRequest' }),
)

export type ListScramSecretsRequest = v.InferOutput<typeof ListScramSecretsRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListClientVpcConnectionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListClientVpcConnectionsRequest' }),
)

export type ListClientVpcConnectionsRequest = v.InferOutput<
  typeof ListClientVpcConnectionsRequestSchema
>

export const ListVpcConnectionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListVpcConnectionsRequest' }),
)

export type ListVpcConnectionsRequest = v.InferOutput<typeof ListVpcConnectionsRequestSchema>

export const RejectClientVpcConnectionRequestSchema = v.pipe(
  v.object({
    VpcConnectionArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('\n            <p>The VPC connection ARN.</p>\n         ')),
    ]),
  }),
  v.metadata({ ref: 'RejectClientVpcConnectionRequest' }),
)

export type RejectClientVpcConnectionRequest = v.InferOutput<
  typeof RejectClientVpcConnectionRequestSchema
>

export const PutClusterPolicyRequestSchema = v.pipe(
  v.object({
    CurrentVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('\n            <p>The policy version.</p>\n         ')),
      ]),
    ),
    Policy: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('\n            <p>The policy.</p>\n         ')),
    ]),
  }),
  v.metadata({ ref: 'PutClusterPolicyRequest' }),
)

export type PutClusterPolicyRequest = v.InferOutput<typeof PutClusterPolicyRequestSchema>

export const RebootBrokerRequestSchema = v.pipe(
  v.pipe(
    v.object({
      BrokerIds: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The list of broker IDs to be rebooted. The reboot-broker operation supports rebooting one broker at a time.</p>\n         ',
          ),
        ),
      ]),
    }),
    v.description('Reboots a node.'),
  ),
  v.metadata({ ref: 'RebootBrokerRequest' }),
)

export type RebootBrokerRequest = v.InferOutput<typeof RebootBrokerRequestSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description('\n            <p>The key-value pair for the resource tag.</p>\n         '),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateBrokerCountRequestSchema = v.pipe(
  v.object({
    CurrentVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
        ),
      ),
    ]),
    TargetNumberOfBrokerNodes: v.intersect([
      IntegerMin1Max15Schema,
      v.pipe(
        v.any(),
        v.description(
          '\n            <p>The number of broker nodes that you want the cluster to have after this operation completes successfully.</p>\n         ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateBrokerCountRequest' }),
)

export type UpdateBrokerCountRequest = v.InferOutput<typeof UpdateBrokerCountRequestSchema>

export const UpdateBrokerTypeRequestSchema = v.pipe(
  v.object({
    CurrentVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '\n            <p>The cluster version that you want to change. After this operation completes successfully, the cluster will have a new version.</p>\n         ',
        ),
      ),
    ]),
    TargetInstanceType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '\n            <p>The Amazon MSK broker type that you want all of the brokers in this cluster to be.</p>\n         ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateBrokerTypeRequest' }),
)

export type UpdateBrokerTypeRequest = v.InferOutput<typeof UpdateBrokerTypeRequestSchema>

export const UpdateBrokerStorageRequestSchema = v.pipe(
  v.object({
    CurrentVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
        ),
      ),
    ]),
    TargetBrokerEBSVolumeInfo: v.intersect([
      ListOfBrokerEBSVolumeInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          '\n            <p>Describes the target volume size and the ID of the broker to apply the update to.</p>\n         ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateBrokerStorageRequest' }),
)

export type UpdateBrokerStorageRequest = v.InferOutput<typeof UpdateBrokerStorageRequestSchema>

export const UpdateClusterConfigurationRequestSchema = v.pipe(
  v.object({
    ConfigurationInfo: v.intersect([
      ConfigurationInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          '\n            <p>Represents the configuration that you want MSK to use for the brokers in a cluster.</p>\n         ',
        ),
      ),
    ]),
    CurrentVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '\n            <p>The version of the cluster that needs to be updated.</p>\n         ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateClusterConfigurationRequest' }),
)

export type UpdateClusterConfigurationRequest = v.InferOutput<
  typeof UpdateClusterConfigurationRequestSchema
>

export const UpdateClusterKafkaVersionRequestSchema = v.pipe(
  v.object({
    ConfigurationInfo: v.optional(
      v.intersect([
        ConfigurationInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The custom configuration that should be applied on the new version of cluster.</p>\n            ',
          ),
        ),
      ]),
    ),
    CurrentVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('\n            <p>Current cluster version.</p>\n            ')),
    ]),
    TargetKafkaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('\n            <p>Target Kafka version.</p>\n            ')),
    ]),
  }),
  v.metadata({ ref: 'UpdateClusterKafkaVersionRequest' }),
)

export type UpdateClusterKafkaVersionRequest = v.InferOutput<
  typeof UpdateClusterKafkaVersionRequestSchema
>

export const UpdateMonitoringRequestSchema = v.pipe(
  v.pipe(
    v.object({
      CurrentVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
          ),
        ),
      ]),
      EnhancedMonitoring: v.optional(
        v.intersect([
          EnhancedMonitoringSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Specifies which Apache Kafka metrics Amazon MSK gathers and sends to Amazon CloudWatch for this cluster.</p>\n         ',
            ),
          ),
        ]),
      ),
      OpenMonitoring: v.optional(
        v.intersect([
          OpenMonitoringInfoSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>The settings for open monitoring.</p>\n         '),
          ),
        ]),
      ),
      LoggingInfo: v.optional(v.intersect([LoggingInfoSchema, v.any()])),
    }),
    v.description('Request body for UpdateMonitoring.'),
  ),
  v.metadata({ ref: 'UpdateMonitoringRequest' }),
)

export type UpdateMonitoringRequest = v.InferOutput<typeof UpdateMonitoringRequestSchema>

export const UpdateSecurityRequestSchema = v.pipe(
  v.object({
    ClientAuthentication: v.optional(
      v.intersect([
        ClientAuthenticationSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Includes all client authentication related information.</p>\n         ',
          ),
        ),
      ]),
    ),
    CurrentVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
        ),
      ),
    ]),
    EncryptionInfo: v.optional(
      v.intersect([
        EncryptionInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Includes all encryption-related information.</p>\n         ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateSecurityRequest' }),
)

export type UpdateSecurityRequest = v.InferOutput<typeof UpdateSecurityRequestSchema>

export const UpdateStorageRequestSchema = v.pipe(
  v.pipe(
    v.object({
      CurrentVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
          ),
        ),
      ]),
      ProvisionedThroughput: v.optional(
        v.intersect([
          ProvisionedThroughputSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>EBS volume provisioned throughput information.</p>\n         ',
            ),
          ),
        ]),
      ),
      StorageMode: v.optional(
        v.intersect([
          StorageModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '\n            <p>Controls storage mode for supported storage tiers.</p>\n         ',
            ),
          ),
        ]),
      ),
      VolumeSizeGB: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('\n            <p>size of the EBS volume to update.</p>\n         '),
          ),
        ]),
      ),
    }),
    v.description(
      '\n            <p>Request object for UpdateStorage api. Its used to update the storage attributes for the cluster.</p>\n         ',
    ),
  ),
  v.metadata({ ref: 'UpdateStorageRequest' }),
)

export type UpdateStorageRequest = v.InferOutput<typeof UpdateStorageRequestSchema>

export const UpdateConfigurationRequestSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>The description of the configuration revision.</p>\n         ',
          ),
        ),
      ]),
    ),
    ServerProperties: v.intersect([
      BlobSchema,
      v.pipe(
        v.any(),
        v.description(
          '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateConfigurationRequest' }),
)

export type UpdateConfigurationRequest = v.InferOutput<typeof UpdateConfigurationRequestSchema>

export const UpdateConnectivityRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ConnectivityInfo: v.intersect([
        ConnectivityInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '\n            <p>Information about the broker access configuration.</p>\n         ',
          ),
        ),
      ]),
      CurrentVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
          ),
        ),
      ]),
    }),
    v.description('Request body for UpdateConnectivity.'),
  ),
  v.metadata({ ref: 'UpdateConnectivityRequest' }),
)

export type UpdateConnectivityRequest = v.InferOutput<typeof UpdateConnectivityRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
