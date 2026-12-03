import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  StringSchema,
  BrokerAZDistributionSchema,
  ListOfStringSchema,
  StringMin5Max32Schema,
  StorageInfoSchema,
  ConnectivityInfoSchema,
  SaslSchema,
  TlsSchema,
  UnauthenticatedSchema,
  LongSchema,
  EncryptionAtRestSchema,
  EncryptionInTransitSchema,
  PrometheusInfoSchema,
  BrokerLogsSchema,
  BrokerEBSVolumeInfoSchema,
  PublicAccessSchema,
  VpcConnectivitySchema,
  BooleanSchema,
  IntegerSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/clusters/:clusterArn/scram-secrets',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:clusterArn/scram-secrets',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        secretArnList: Type.Array(StringSchema, {
          description: '\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/clusters/:clusterArn/scram-secrets',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        secretArnList: Type.Array(StringSchema, {
          description: '\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters',
    tbValidator(
      'query',
      Type.Object({
        clusterNameFilter: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        brokerNodeGroupInfo: Type.Object(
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
            ClientSubnets: Type.Optional(
              Type.Intersect([
                ListOfStringSchema,
                Type.Any({
                  description:
                    "\n            <p>The list of subnets to connect to in the client virtual private cloud (VPC). AWS creates elastic network interfaces inside these subnets. Client applications use elastic network interfaces to produce and consume data. Client subnets can't occupy the Availability Zone with ID use use1-az3.</p>\n         ",
                }),
              ]),
            ),
            InstanceType: Type.Optional(
              Type.Intersect([
                StringMin5Max32Schema,
                Type.Any({
                  description:
                    '\n            <p>The type of Amazon EC2 instances to use for Apache Kafka brokers. The following instance types are allowed: kafka.m5.large, kafka.m5.xlarge, kafka.m5.2xlarge,\nkafka.m5.4xlarge, kafka.m5.12xlarge, and kafka.m5.24xlarge.</p>\n         ',
                }),
              ]),
            ),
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
            description:
              '\n            <p>Describes the setup to be used for Apache Kafka broker nodes in the cluster.</p>\n         ',
          },
        ),
        clientAuthentication: Type.Optional(
          Type.Object(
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
              description:
                '\n            <p>Includes all client authentication information.</p>\n         ',
            },
          ),
        ),
        clusterName: Type.String({
          minLength: 1,
          maxLength: 64,
          description: '\n            <p>The name of the cluster.</p>\n         ',
        }),
        configurationInfo: Type.Optional(
          Type.Object(
            {
              Arn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: '\n            <p>ARN of the configuration to use.</p>\n         ',
                  }),
                ]),
              ),
              Revision: Type.Optional(
                Type.Intersect([
                  LongSchema,
                  Type.Any({
                    description:
                      '\n            <p>The revision of the configuration to use.</p>\n         ',
                  }),
                ]),
              ),
            },
            {
              description:
                '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
            },
          ),
        ),
        encryptionInfo: Type.Optional(
          Type.Object(
            {
              EncryptionAtRest: Type.Optional(
                Type.Intersect([
                  EncryptionAtRestSchema,
                  Type.Any({
                    description:
                      '\n            <p>The data-volume encryption details.</p>\n         ',
                  }),
                ]),
              ),
              EncryptionInTransit: Type.Optional(
                Type.Intersect([
                  EncryptionInTransitSchema,
                  Type.Any({
                    description:
                      '\n            <p>The details for encryption in transit.</p>\n         ',
                  }),
                ]),
              ),
            },
            {
              description:
                '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
            },
          ),
        ),
        enhancedMonitoring: Type.Optional(
          Type.Union(
            [
              Type.Literal('DEFAULT'),
              Type.Literal('PER_BROKER'),
              Type.Literal('PER_TOPIC_PER_BROKER'),
              Type.Literal('PER_TOPIC_PER_PARTITION'),
            ],
            {
              description:
                '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
            },
          ),
        ),
        openMonitoring: Type.Optional(
          Type.Object(
            {
              Prometheus: Type.Optional(
                Type.Intersect([
                  PrometheusInfoSchema,
                  Type.Any({ description: '\n            <p>Prometheus settings.</p>\n         ' }),
                ]),
              ),
            },
            {
              description:
                '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
            },
          ),
        ),
        kafkaVersion: Type.String({
          minLength: 1,
          maxLength: 128,
          description: '\n            <p>The version of Apache Kafka.</p>\n         ',
        }),
        loggingInfo: Type.Optional(
          Type.Object(
            { BrokerLogs: Type.Optional(Type.Intersect([BrokerLogsSchema, Type.Any()])) },
            { description: '' },
          ),
        ),
        numberOfBrokerNodes: Type.Integer({
          minimum: 1,
          maximum: 15,
          description: '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: '\n            <p>Create tags when creating the cluster.</p>\n         ',
          }),
        ),
        storageMode: Type.Optional(
          Type.Union([Type.Literal('LOCAL'), Type.Literal('TIERED')], {
            description: 'Controls storage mode for various supported storage tiers.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/configurations',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            description: '\n            <p>The description of the configuration.</p>\n         ',
          }),
        ),
        kafkaVersions: Type.Optional(
          Type.Array(StringSchema, {
            description:
              '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
          }),
        ),
        name: Type.String({
          description: '\n            <p>The name of the configuration.</p>\n         ',
        }),
        serverProperties: Type.String({
          description:
            '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/vpc-connection',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        targetClusterArn: Type.String({
          description:
            '\n            <p>The cluster Amazon Resource Name (ARN) for the VPC connection.</p>\n         ',
        }),
        authentication: Type.String({
          description: '\n            <p>The authentication type of VPC connection.</p>\n         ',
        }),
        vpcId: Type.String({
          description: '\n            <p>The VPC ID of VPC connection.</p>\n         ',
        }),
        clientSubnets: Type.Array(StringSchema, {
          description: '\n            <p>The list of client subnets.</p>\n         ',
        }),
        securityGroups: Type.Array(StringSchema, {
          description: '\n            <p>The list of security groups.</p>\n         ',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: '\n            <p>A map of tags for the VPC connection.</p>\n         ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:clusterArn',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:clusterArn',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator('query', Type.Object({ currentVersion: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:clusterArn/policy',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/policy',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        currentVersion: Type.Optional(
          Type.String({ description: '\n            <p>The policy version.</p>\n         ' }),
        ),
        policy: Type.String({ description: '\n            <p>The policy.</p>\n         ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:clusterArn/policy',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:arn',
    tbValidator('param', Type.Object({ arn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/configurations/:arn',
    tbValidator('param', Type.Object({ arn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            description:
              '\n            <p>The description of the configuration revision.</p>\n         ',
          }),
        ),
        serverProperties: Type.String({
          description:
            '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/configurations/:arn',
    tbValidator('param', Type.Object({ arn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vpc-connection/:arn',
    tbValidator('param', Type.Object({ arn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/vpc-connection/:arn',
    tbValidator('param', Type.Object({ arn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/operations/:clusterOperationArn',
    tbValidator('param', Type.Object({ clusterOperationArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:arn/revisions/:revision',
    tbValidator(
      'param',
      Type.Object({
        arn: Type.String(),
        revision: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:clusterArn/bootstrap-brokers',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/compatible-kafka-versions',
    tbValidator('query', Type.Object({ clusterArn: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:clusterArn/operations',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:arn/revisions',
    tbValidator('param', Type.Object({ arn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/kafka-versions',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:clusterArn/nodes',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:resourceArn',
    tbValidator('param', Type.Object({ resourceArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/:resourceArn',
    tbValidator('param', Type.Object({ resourceArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        tags: Type.Record(Type.String(), StringSchema, {
          description: '\n            <p>The key-value pair for the resource tag.</p>\n         ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:clusterArn/client-vpc-connections',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vpc-connections',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/client-vpc-connection',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        vpcConnectionArn: Type.String({
          description: '\n            <p>The VPC connection ARN.</p>\n         ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/reboot-broker',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        brokerIds: Type.Array(StringSchema, {
          description:
            '\n            <p>The list of broker IDs to be rebooted. The reboot-broker operation supports rebooting one broker at a time.</p>\n         ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:resourceArn#tagKeys',
    tbValidator('param', Type.Object({ resourceArn: Type.String() })),
    tbValidator('query', Type.Object({ tagKeys: Type.Array(StringSchema) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/nodes/count',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        currentVersion: Type.String({
          description:
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
        }),
        targetNumberOfBrokerNodes: Type.Integer({
          minimum: 1,
          maximum: 15,
          description:
            '\n            <p>The number of broker nodes that you want the cluster to have after this operation completes successfully.</p>\n         ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/nodes/type',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        currentVersion: Type.String({
          description:
            '\n            <p>The cluster version that you want to change. After this operation completes successfully, the cluster will have a new version.</p>\n         ',
        }),
        targetInstanceType: Type.String({
          description:
            '\n            <p>The Amazon MSK broker type that you want all of the brokers in this cluster to be.</p>\n         ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/nodes/storage',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        currentVersion: Type.String({
          description:
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
        }),
        targetBrokerEBSVolumeInfo: Type.Array(BrokerEBSVolumeInfoSchema, {
          description:
            '\n            <p>Describes the target volume size and the ID of the broker to apply the update to.</p>\n         ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/connectivity',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        connectivityInfo: Type.Object(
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
            description:
              '\n            <p>Information about the broker access configuration.</p>\n         ',
          },
        ),
        currentVersion: Type.String({
          description:
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/configuration',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        configurationInfo: Type.Object(
          {
            Arn: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description: '\n            <p>ARN of the configuration to use.</p>\n         ',
                }),
              ]),
            ),
            Revision: Type.Optional(
              Type.Intersect([
                LongSchema,
                Type.Any({
                  description:
                    '\n            <p>The revision of the configuration to use.</p>\n         ',
                }),
              ]),
            ),
          },
          {
            description:
              '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
          },
        ),
        currentVersion: Type.String({
          description:
            '\n            <p>The version of the cluster that needs to be updated.</p>\n         ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/version',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        configurationInfo: Type.Optional(
          Type.Object(
            {
              Arn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: '\n            <p>ARN of the configuration to use.</p>\n         ',
                  }),
                ]),
              ),
              Revision: Type.Optional(
                Type.Intersect([
                  LongSchema,
                  Type.Any({
                    description:
                      '\n            <p>The revision of the configuration to use.</p>\n         ',
                  }),
                ]),
              ),
            },
            {
              description:
                '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
            },
          ),
        ),
        currentVersion: Type.String({
          description: '\n            <p>Current cluster version.</p>\n            ',
        }),
        targetKafkaVersion: Type.String({
          description: '\n            <p>Target Kafka version.</p>\n            ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/monitoring',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        currentVersion: Type.String({
          description:
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
        }),
        enhancedMonitoring: Type.Optional(
          Type.Union(
            [
              Type.Literal('DEFAULT'),
              Type.Literal('PER_BROKER'),
              Type.Literal('PER_TOPIC_PER_BROKER'),
              Type.Literal('PER_TOPIC_PER_PARTITION'),
            ],
            {
              description:
                '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
            },
          ),
        ),
        openMonitoring: Type.Optional(
          Type.Object(
            {
              Prometheus: Type.Optional(
                Type.Intersect([
                  PrometheusInfoSchema,
                  Type.Any({ description: '\n            <p>Prometheus settings.</p>\n         ' }),
                ]),
              ),
            },
            {
              description:
                '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
            },
          ),
        ),
        loggingInfo: Type.Optional(
          Type.Object(
            { BrokerLogs: Type.Optional(Type.Intersect([BrokerLogsSchema, Type.Any()])) },
            { description: '' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/clusters/:clusterArn/security',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        clientAuthentication: Type.Optional(
          Type.Object(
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
              description:
                '\n            <p>Includes all client authentication information.</p>\n         ',
            },
          ),
        ),
        currentVersion: Type.String({
          description:
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
        }),
        encryptionInfo: Type.Optional(
          Type.Object(
            {
              EncryptionAtRest: Type.Optional(
                Type.Intersect([
                  EncryptionAtRestSchema,
                  Type.Any({
                    description:
                      '\n            <p>The data-volume encryption details.</p>\n         ',
                  }),
                ]),
              ),
              EncryptionInTransit: Type.Optional(
                Type.Intersect([
                  EncryptionInTransitSchema,
                  Type.Any({
                    description:
                      '\n            <p>The details for encryption in transit.</p>\n         ',
                  }),
                ]),
              ),
            },
            {
              description:
                '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/storage',
    tbValidator('param', Type.Object({ clusterArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        currentVersion: Type.String({
          description:
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
        }),
        provisionedThroughput: Type.Optional(
          Type.Object(
            {
              Enabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      '\n            <p>Provisioned throughput is enabled or not.</p>\n         ',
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
              description:
                '\n            <p>Contains information about provisioned throughput for EBS storage volumes attached to kafka broker nodes.</p>\n         ',
            },
          ),
        ),
        storageMode: Type.Optional(
          Type.Union([Type.Literal('LOCAL'), Type.Literal('TIERED')], {
            description: 'Controls storage mode for various supported storage tiers.',
          }),
        ),
        volumeSizeGB: Type.Optional(
          Type.Integer({
            description: '\n            <p>size of the EBS volume to update.</p>\n         ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
