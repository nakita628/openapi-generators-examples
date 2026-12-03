import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        clusterNameFilter: z.string().exactOptional(),
        clusterTypeFilter: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/clusters',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clusterName: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: '\n            <p>The name of the cluster.</p>\n         ' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              '\n            <p>A map of tags that you want the cluster to have.</p>\n         ',
          })
          .exactOptional(),
        provisioned: z
          .object({
            BrokerNodeGroupInfo: z
              .intersection(
                BrokerNodeGroupInfoSchema,
                z
                  .any()
                  .meta({
                    description: '\n            <p>Information about the brokers.</p>\n         ',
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
                    description:
                      '\n            <p>The settings for open monitoring.</p>\n         ',
                  }),
              )
              .exactOptional(),
            KafkaVersion: z
              .intersection(
                StringMin1Max128Schema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>The Apache Kafka version that you want for the cluster.</p>\n         ',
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
            NumberOfBrokerNodes: z
              .intersection(
                IntegerMin1Max15Schema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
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
          .meta({ description: '\n            <p>Provisioned cluster request.</p>\n         ' })
          .exactOptional(),
        serverless: z
          .object({
            VpcConfigs: z
              .intersection(
                ListOfVpcConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
                  }),
              )
              .exactOptional(),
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
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/clusters/:clusterArn',
    sValidator('param', z.object({ clusterArn: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/operations/:clusterOperationArn',
    sValidator('param', z.object({ clusterOperationArn: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/clusters/:clusterArn/operations',
    sValidator('param', z.object({ clusterArn: z.string() })),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
