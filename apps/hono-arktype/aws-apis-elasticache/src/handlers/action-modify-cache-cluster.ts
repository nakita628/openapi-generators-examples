import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  StringSchema,
  DestinationDetailsSchema,
  DestinationTypeSchema,
  LogTypeSchema,
  LogFormatSchema,
} from '../components'

export const actionModifyCacheClusterHandler = new Hono()
  .get(
    '/#Action=ModifyCacheCluster',
    sValidator(
      'query',
      type({
        CacheClusterId: 'string',
        'NumCacheNodes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'CacheNodeIdsToRemove?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'AZMode?': "'single-az' | 'cross-az'",
        'NewAvailabilityZones?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'CacheSecurityGroupNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'SecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'PreferredMaintenanceWindow?': 'string',
        'NotificationTopicArn?': 'string',
        'CacheParameterGroupName?': 'string',
        'NotificationTopicStatus?': 'string',
        'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'EngineVersion?': 'string',
        'AutoMinorVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'SnapshotRetentionLimit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'SnapshotWindow?': 'string',
        'CacheNodeType?': 'string',
        'AuthToken?': 'string',
        'AuthTokenUpdateStrategy?': "'SET' | 'ROTATE' | 'DELETE'",
        'LogDeliveryConfigurations?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'LogType?': type(LogTypeSchema).and(
                  type('unknown').describe(
                    'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
                  ),
                ),
                'DestinationType?': type(DestinationTypeSchema).and(
                  type('unknown').describe(
                    'Specify either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code> as the destination type.',
                  ),
                ),
                'DestinationDetails?': type(DestinationDetailsSchema).and(
                  type('unknown').describe(
                    'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
                  ),
                ),
                'LogFormat?': type(LogFormatSchema).and(
                  type('unknown').describe('Specifies either JSON or TEXT'),
                ),
                'Enabled?': type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    'Specify if log delivery is enabled. Default <code>true</code>.',
                  ),
                ),
              }).describe('Specifies the destination, format and type of the logs. '),
            ).and('unknown'),
          ).array(),
        ),
        'IpDiscovery?': "'ipv4' | 'ipv6'",
        Action: "'ModifyCacheCluster'",
        Version: "'2015-02-02'",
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
    '/#Action=ModifyCacheCluster',
    sValidator('query', type({ Action: "'ModifyCacheCluster'", Version: "'2015-02-02'" })),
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
