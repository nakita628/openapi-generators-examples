import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TagSchema,
  StringSchema,
  DestinationDetailsSchema,
  DestinationTypeSchema,
  LogTypeSchema,
  LogFormatSchema,
} from '../components'

export const actionCreateCacheClusterHandler = new Hono()
  .get(
    '/#Action=CreateCacheCluster',
    sValidator(
      'query',
      v.object({
        CacheClusterId: v.string(),
        ReplicationGroupId: v.optional(v.string()),
        AZMode: v.optional(v.picklist(['single-az', 'cross-az'])),
        PreferredAvailabilityZone: v.optional(v.string()),
        PreferredAvailabilityZones: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        NumCacheNodes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        CacheNodeType: v.optional(v.string()),
        Engine: v.optional(v.string()),
        EngineVersion: v.optional(v.string()),
        CacheParameterGroupName: v.optional(v.string()),
        CacheSubnetGroupName: v.optional(v.string()),
        CacheSecurityGroupNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        SecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        SnapshotArns: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        SnapshotName: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        Port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        NotificationTopicArn: v.optional(v.string()),
        AutoMinorVersionUpgrade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        SnapshotRetentionLimit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        SnapshotWindow: v.optional(v.string()),
        AuthToken: v.optional(v.string()),
        OutpostMode: v.optional(v.picklist(['single-outpost', 'cross-outpost'])),
        PreferredOutpostArn: v.optional(v.string()),
        PreferredOutpostArns: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        LogDeliveryConfigurations: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      LogType: v.intersect([
                        LogTypeSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
                          ),
                        ),
                      ]),
                      DestinationType: v.intersect([
                        DestinationTypeSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'Specify either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code> as the destination type.',
                          ),
                        ),
                      ]),
                      DestinationDetails: v.intersect([
                        DestinationDetailsSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
                          ),
                        ),
                      ]),
                      LogFormat: v.intersect([
                        LogFormatSchema,
                        v.pipe(v.any(), v.description('Specifies either JSON or TEXT')),
                      ]),
                      Enabled: v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'Specify if log delivery is enabled. Default <code>true</code>.',
                          ),
                        ),
                      ]),
                    }),
                  ),
                  v.description('Specifies the destination, format and type of the logs. '),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        TransitEncryptionEnabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        NetworkType: v.optional(v.picklist(['ipv4', 'ipv6', 'dual_stack'])),
        IpDiscovery: v.optional(v.picklist(['ipv4', 'ipv6'])),
        Action: v.literal('CreateCacheCluster'),
        Version: v.literal('2015-02-02'),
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
  .post(
    '/#Action=CreateCacheCluster',
    sValidator(
      'query',
      v.object({ Action: v.literal('CreateCacheCluster'), Version: v.literal('2015-02-02') }),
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
