import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        CacheClusterId: z.string(),
        NumCacheNodes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        CacheNodeIdsToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        AZMode: z.enum(['single-az', 'cross-az']).exactOptional(),
        NewAvailabilityZones: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        CacheSecurityGroupNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        SecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        NotificationTopicArn: z.string().exactOptional(),
        CacheParameterGroupName: z.string().exactOptional(),
        NotificationTopicStatus: z.string().exactOptional(),
        ApplyImmediately: z.stringbool().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        SnapshotRetentionLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        SnapshotWindow: z.string().exactOptional(),
        CacheNodeType: z.string().exactOptional(),
        AuthToken: z.string().exactOptional(),
        AuthTokenUpdateStrategy: z.enum(['SET', 'ROTATE', 'DELETE']).exactOptional(),
        LogDeliveryConfigurations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    LogType: z
                      .intersection(
                        LogTypeSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
                          }),
                      )
                      .exactOptional(),
                    DestinationType: z
                      .intersection(
                        DestinationTypeSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Specify either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code> as the destination type.',
                          }),
                      )
                      .exactOptional(),
                    DestinationDetails: z
                      .intersection(
                        DestinationDetailsSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
                          }),
                      )
                      .exactOptional(),
                    LogFormat: z
                      .intersection(
                        LogFormatSchema,
                        z.any().meta({ description: 'Specifies either JSON or TEXT' }),
                      )
                      .exactOptional(),
                    Enabled: z
                      .intersection(
                        z.stringbool(),
                        z
                          .any()
                          .meta({
                            description:
                              'Specify if log delivery is enabled. Default <code>true</code>.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Specifies the destination, format and type of the logs. ',
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
        Action: z.literal('ModifyCacheCluster'),
        Version: z.literal('2015-02-02'),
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
    '/#Action=ModifyCacheCluster',
    sValidator(
      'query',
      z.object({ Action: z.literal('ModifyCacheCluster'), Version: z.literal('2015-02-02') }),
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
