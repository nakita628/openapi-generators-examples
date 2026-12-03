import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:clusterArn/scram-secrets',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        secretArnList: v.pipe(
          v.array(StringSchema),
          v.description('\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/clusters/:clusterArn/scram-secrets',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        secretArnList: v.pipe(
          v.array(StringSchema),
          v.description('\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters',
    sValidator(
      'query',
      v.partial(
        v.object({
          clusterNameFilter: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        brokerNodeGroupInfo: v.pipe(
          v.partial(
            v.object({
              BrokerAZDistribution: v.intersect([
                BrokerAZDistributionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "\n            <p>The distribution of broker nodes across Availability Zones. This is an optional parameter. If you don't specify it, Amazon MSK gives it the value DEFAULT. You can also explicitly set this parameter to the value DEFAULT. No other values are currently allowed.</p>\n         <p>Amazon MSK distributes the broker nodes evenly across the Availability Zones that correspond to the subnets you provide when you create the cluster.</p>\n         ",
                  ),
                ),
              ]),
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
              SecurityGroups: v.intersect([
                ListOfStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "\n            <p>The AWS security groups to associate with the elastic network interfaces in order to specify who can connect to and communicate with the Amazon MSK cluster. If you don't specify a security group, Amazon MSK uses the default security group associated with the VPC.</p>\n         ",
                  ),
                ),
              ]),
              StorageInfo: v.intersect([
                StorageInfoSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '\n            <p>Contains information about storage volumes attached to MSK broker nodes.</p>\n         ',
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
              ZoneIds: v.intersect([
                ListOfStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '\n            <p>The list of zoneIds for the cluster in the virtual private cloud (VPC).</p>\n         ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '\n            <p>Describes the setup to be used for Apache Kafka broker nodes in the cluster.</p>\n         ',
          ),
        ),
        clientAuthentication: v.optional(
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
        ),
        clusterName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('\n            <p>The name of the cluster.</p>\n         '),
        ),
        configurationInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Arn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>ARN of the configuration to use.</p>\n         ',
                    ),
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
            ),
            v.description(
              '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
            ),
          ),
        ),
        encryptionInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EncryptionAtRest: v.intersect([
                  EncryptionAtRestSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The data-volume encryption details.</p>\n         ',
                    ),
                  ),
                ]),
                EncryptionInTransit: v.intersect([
                  EncryptionInTransitSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The details for encryption in transit.</p>\n         ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
            ),
          ),
        ),
        enhancedMonitoring: v.optional(
          v.pipe(
            v.picklist([
              'DEFAULT',
              'PER_BROKER',
              'PER_TOPIC_PER_BROKER',
              'PER_TOPIC_PER_PARTITION',
            ]),
            v.description(
              '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
            ),
          ),
        ),
        openMonitoring: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Prometheus: v.intersect([
                  PrometheusInfoSchema,
                  v.pipe(
                    v.any(),
                    v.description('\n            <p>Prometheus settings.</p>\n         '),
                  ),
                ]),
              }),
            ),
            v.description(
              '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
            ),
          ),
        ),
        kafkaVersion: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('\n            <p>The version of Apache Kafka.</p>\n         '),
        ),
        loggingInfo: v.optional(
          v.pipe(
            v.partial(v.object({ BrokerLogs: v.intersect([BrokerLogsSchema, v.any()]) })),
            v.description(''),
          ),
        ),
        numberOfBrokerNodes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(15)),
          v.description(
            '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('\n            <p>Create tags when creating the cluster.</p>\n         '),
          ),
        ),
        storageMode: v.optional(
          v.pipe(
            v.picklist(['LOCAL', 'TIERED']),
            v.description('Controls storage mode for various supported storage tiers.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/configurations',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('\n            <p>The description of the configuration.</p>\n         '),
          ),
        ),
        kafkaVersions: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('\n            <p>The name of the configuration.</p>\n         '),
        ),
        serverProperties: v.pipe(
          v.string(),
          v.description(
            '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/vpc-connection',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        targetClusterArn: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The cluster Amazon Resource Name (ARN) for the VPC connection.</p>\n         ',
          ),
        ),
        authentication: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The authentication type of VPC connection.</p>\n         ',
          ),
        ),
        vpcId: v.pipe(
          v.string(),
          v.description('\n            <p>The VPC ID of VPC connection.</p>\n         '),
        ),
        clientSubnets: v.pipe(
          v.array(StringSchema),
          v.description('\n            <p>The list of client subnets.</p>\n         '),
        ),
        securityGroups: v.pipe(
          v.array(StringSchema),
          v.description('\n            <p>The list of security groups.</p>\n         '),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('\n            <p>A map of tags for the VPC connection.</p>\n         '),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:clusterArn',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:clusterArn',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator('query', v.partial(v.object({ currentVersion: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:clusterArn/policy',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/policy',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        currentVersion: v.optional(
          v.pipe(v.string(), v.description('\n            <p>The policy version.</p>\n         ')),
        ),
        policy: v.pipe(v.string(), v.description('\n            <p>The policy.</p>\n         ')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:clusterArn/policy',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:arn',
    sValidator('param', v.object({ arn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/configurations/:arn',
    sValidator('param', v.object({ arn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '\n            <p>The description of the configuration revision.</p>\n         ',
            ),
          ),
        ),
        serverProperties: v.pipe(
          v.string(),
          v.description(
            '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/configurations/:arn',
    sValidator('param', v.object({ arn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vpc-connection/:arn',
    sValidator('param', v.object({ arn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/vpc-connection/:arn',
    sValidator('param', v.object({ arn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/operations/:clusterOperationArn',
    sValidator('param', v.object({ clusterOperationArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:arn/revisions/:revision',
    sValidator(
      'param',
      v.object({
        arn: v.string(),
        revision: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:clusterArn/bootstrap-brokers',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/compatible-kafka-versions',
    sValidator('query', v.partial(v.object({ clusterArn: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:clusterArn/operations',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:arn/revisions',
    sValidator('param', v.object({ arn: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/kafka-versions',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:clusterArn/nodes',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:resourceArn',
    sValidator('param', v.object({ resourceArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/:resourceArn',
    sValidator('param', v.object({ resourceArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        tags: v.pipe(
          v.record(v.string(), StringSchema),
          v.description('\n            <p>The key-value pair for the resource tag.</p>\n         '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:clusterArn/client-vpc-connections',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vpc-connections',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/client-vpc-connection',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        vpcConnectionArn: v.pipe(
          v.string(),
          v.description('\n            <p>The VPC connection ARN.</p>\n         '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/reboot-broker',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        brokerIds: v.pipe(
          v.array(StringSchema),
          v.description(
            '\n            <p>The list of broker IDs to be rebooted. The reboot-broker operation supports rebooting one broker at a time.</p>\n         ',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:resourceArn#tagKeys',
    sValidator('param', v.object({ resourceArn: v.string() })),
    sValidator(
      'query',
      v.object({
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/nodes/count',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        currentVersion: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
          ),
        ),
        targetNumberOfBrokerNodes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(15)),
          v.description(
            '\n            <p>The number of broker nodes that you want the cluster to have after this operation completes successfully.</p>\n         ',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/nodes/type',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        currentVersion: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The cluster version that you want to change. After this operation completes successfully, the cluster will have a new version.</p>\n         ',
          ),
        ),
        targetInstanceType: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The Amazon MSK broker type that you want all of the brokers in this cluster to be.</p>\n         ',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/nodes/storage',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        currentVersion: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
          ),
        ),
        targetBrokerEBSVolumeInfo: v.pipe(
          v.array(BrokerEBSVolumeInfoSchema),
          v.description(
            '\n            <p>Describes the target volume size and the ID of the broker to apply the update to.</p>\n         ',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/connectivity',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        connectivityInfo: v.pipe(
          v.partial(
            v.object({
              PublicAccess: v.intersect([
                PublicAccessSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '\n            <p>Public access control for brokers.</p>\n         ',
                  ),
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
        currentVersion: v.pipe(
          v.string(),
          v.description(
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/configuration',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        configurationInfo: v.pipe(
          v.partial(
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
          ),
          v.description(
            '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
          ),
        ),
        currentVersion: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The version of the cluster that needs to be updated.</p>\n         ',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/version',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        configurationInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Arn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>ARN of the configuration to use.</p>\n         ',
                    ),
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
            ),
            v.description(
              '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
            ),
          ),
        ),
        currentVersion: v.pipe(
          v.string(),
          v.description('\n            <p>Current cluster version.</p>\n            '),
        ),
        targetKafkaVersion: v.pipe(
          v.string(),
          v.description('\n            <p>Target Kafka version.</p>\n            '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/monitoring',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        currentVersion: v.pipe(
          v.string(),
          v.description(
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
          ),
        ),
        enhancedMonitoring: v.optional(
          v.pipe(
            v.picklist([
              'DEFAULT',
              'PER_BROKER',
              'PER_TOPIC_PER_BROKER',
              'PER_TOPIC_PER_PARTITION',
            ]),
            v.description(
              '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
            ),
          ),
        ),
        openMonitoring: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Prometheus: v.intersect([
                  PrometheusInfoSchema,
                  v.pipe(
                    v.any(),
                    v.description('\n            <p>Prometheus settings.</p>\n         '),
                  ),
                ]),
              }),
            ),
            v.description(
              '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
            ),
          ),
        ),
        loggingInfo: v.optional(
          v.pipe(
            v.partial(v.object({ BrokerLogs: v.intersect([BrokerLogsSchema, v.any()]) })),
            v.description(''),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/clusters/:clusterArn/security',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientAuthentication: v.optional(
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
        ),
        currentVersion: v.pipe(
          v.string(),
          v.description(
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
          ),
        ),
        encryptionInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EncryptionAtRest: v.intersect([
                  EncryptionAtRestSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The data-volume encryption details.</p>\n         ',
                    ),
                  ),
                ]),
                EncryptionInTransit: v.intersect([
                  EncryptionInTransitSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The details for encryption in transit.</p>\n         ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/clusters/:clusterArn/storage',
    sValidator('param', v.object({ clusterArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        currentVersion: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
          ),
        ),
        provisionedThroughput: v.optional(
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
        ),
        storageMode: v.optional(
          v.pipe(
            v.picklist(['LOCAL', 'TIERED']),
            v.description('Controls storage mode for various supported storage tiers.'),
          ),
        ),
        volumeSizeGB: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('\n            <p>size of the EBS volume to update.</p>\n         '),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
