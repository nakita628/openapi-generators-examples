import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'clusterNameFilter?': 'string',
        'clusterTypeFilter?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/clusters',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        clusterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('\n            <p>The name of the cluster.</p>\n         '),
        'tags?': type({ '[string]': StringSchema }).describe(
          '\n            <p>A map of tags that you want the cluster to have.</p>\n         ',
        ),
        'provisioned?': type({
          'BrokerNodeGroupInfo?': type(BrokerNodeGroupInfoSchema).and(
            type('unknown').describe(
              '\n            <p>Information about the brokers.</p>\n         ',
            ),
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
            type('unknown').describe(
              '\n            <p>The settings for open monitoring.</p>\n         ',
            ),
          ),
          'KafkaVersion?': type(StringMin1Max128Schema).and(
            type('unknown').describe(
              '\n            <p>The Apache Kafka version that you want for the cluster.</p>\n         ',
            ),
          ),
          'LoggingInfo?': type(LoggingInfoSchema).and(
            type('unknown').describe(
              '\n            <p>Log delivery information for the cluster.</p>\n         ',
            ),
          ),
          'NumberOfBrokerNodes?': type(IntegerMin1Max15Schema).and(
            type('unknown').describe(
              '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
            ),
          ),
          'StorageMode?': type(StorageModeSchema).and(
            type('unknown').describe(
              '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
            ),
          ),
        }).describe('\n            <p>Provisioned cluster request.</p>\n         '),
        'serverless?': type({
          'VpcConfigs?': type(ListOfVpcConfigSchema).and(
            type('unknown').describe(
              '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
            ),
          ),
          'ClientAuthentication?': type(ServerlessClientAuthenticationSchema).and(
            type('unknown').describe(
              '\n            <p>Includes all client authentication information.</p>\n         ',
            ),
          ),
        }).describe('\n            <p>Serverless cluster request.</p>\n         '),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/clusters/:clusterArn',
    sValidator('param', type({ clusterArn: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/operations/:clusterOperationArn',
    sValidator('param', type({ clusterOperationArn: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/clusters/:clusterArn/operations',
    sValidator('param', type({ clusterArn: 'string' })),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
