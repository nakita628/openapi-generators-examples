import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  StringSchema,
  BrokerNodeGroupInfoSchema,
  ClientAuthenticationSchema,
  ConfigurationInfoSchema,
  EncryptionInfoSchema,
  EnhancedMonitoringSchema,
  OpenMonitoringInfoSchema,
  StringMin1Max128Schema,
  LoggingInfoSchema,
  IntegerMin1Max15Schema,
  StorageModeSchema,
  ListOfVpcConfigSchema,
  ServerlessClientAuthenticationSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v2/clusters',
    tbValidator(
      'query',
      Type.Object({
        clusterNameFilter: Type.Optional(Type.String()),
        clusterTypeFilter: Type.Optional(Type.String()),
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
    '/api/v2/clusters',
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
        clusterName: Type.String({
          minLength: 1,
          maxLength: 64,
          description: '\n            <p>The name of the cluster.</p>\n         ',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              '\n            <p>A map of tags that you want the cluster to have.</p>\n         ',
          }),
        ),
        provisioned: Type.Optional(
          Type.Object(
            {
              BrokerNodeGroupInfo: Type.Optional(
                Type.Intersect([
                  BrokerNodeGroupInfoSchema,
                  Type.Any({
                    description: '\n            <p>Information about the brokers.</p>\n         ',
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
                    description:
                      '\n            <p>The settings for open monitoring.</p>\n         ',
                  }),
                ]),
              ),
              KafkaVersion: Type.Optional(
                Type.Intersect([
                  StringMin1Max128Schema,
                  Type.Any({
                    description:
                      '\n            <p>The Apache Kafka version that you want for the cluster.</p>\n         ',
                  }),
                ]),
              ),
              LoggingInfo: Type.Optional(
                Type.Intersect([
                  LoggingInfoSchema,
                  Type.Any({
                    description:
                      '\n            <p>Log delivery information for the cluster.</p>\n         ',
                  }),
                ]),
              ),
              NumberOfBrokerNodes: Type.Optional(
                Type.Intersect([
                  IntegerMin1Max15Schema,
                  Type.Any({
                    description:
                      '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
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
            { description: '\n            <p>Provisioned cluster request.</p>\n         ' },
          ),
        ),
        serverless: Type.Optional(
          Type.Object(
            {
              VpcConfigs: Type.Optional(
                Type.Intersect([
                  ListOfVpcConfigSchema,
                  Type.Any({
                    description:
                      '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
                  }),
                ]),
              ),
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
            { description: '\n            <p>Serverless cluster request.</p>\n         ' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/clusters/:clusterArn',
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
    '/api/v2/operations/:clusterOperationArn',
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
    '/api/v2/clusters/:clusterArn/operations',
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
