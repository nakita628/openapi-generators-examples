import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  StringSchema,
  UserGroupIdSchema,
  DestinationDetailsSchema,
  DestinationTypeSchema,
  LogTypeSchema,
  LogFormatSchema,
} from '../components'

export const actionModifyReplicationGroupHandler = new Hono()
  .get(
    '/#Action=ModifyReplicationGroup',
    sValidator(
      'query',
      v.object({
        ReplicationGroupId: v.string(),
        ReplicationGroupDescription: v.optional(v.string()),
        PrimaryClusterId: v.optional(v.string()),
        SnapshottingClusterId: v.optional(v.string()),
        AutomaticFailoverEnabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        MultiAZEnabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        NodeGroupId: v.optional(v.string()),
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
        PreferredMaintenanceWindow: v.optional(v.string()),
        NotificationTopicArn: v.optional(v.string()),
        CacheParameterGroupName: v.optional(v.string()),
        NotificationTopicStatus: v.optional(v.string()),
        ApplyImmediately: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        EngineVersion: v.optional(v.string()),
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
        CacheNodeType: v.optional(v.string()),
        AuthToken: v.optional(v.string()),
        AuthTokenUpdateStrategy: v.optional(v.picklist(['SET', 'ROTATE', 'DELETE'])),
        UserGroupIdsToAdd: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(UserGroupIdSchema),
          ),
        ),
        UserGroupIdsToRemove: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(UserGroupIdSchema),
          ),
        ),
        RemoveUserGroups: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
        IpDiscovery: v.optional(v.picklist(['ipv4', 'ipv6'])),
        TransitEncryptionEnabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        TransitEncryptionMode: v.optional(v.picklist(['preferred', 'required'])),
        ClusterMode: v.optional(v.picklist(['enabled', 'disabled', 'compatible'])),
        Action: v.literal('ModifyReplicationGroup'),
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
    '/#Action=ModifyReplicationGroup',
    sValidator(
      'query',
      v.object({ Action: v.literal('ModifyReplicationGroup'), Version: v.literal('2015-02-02') }),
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
