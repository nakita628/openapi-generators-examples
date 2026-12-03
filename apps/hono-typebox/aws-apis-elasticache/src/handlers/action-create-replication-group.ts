import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSchema,
  StringSchema,
  UserGroupIdSchema,
  AllowedNodeGroupIdSchema,
  AvailabilityZonesListSchema,
  DestinationDetailsSchema,
  DestinationTypeSchema,
  LogTypeSchema,
  LogFormatSchema,
  OutpostArnsListSchema,
} from '../components'

export const actionCreateReplicationGroupHandler = new Hono()
  .get(
    '/#Action=CreateReplicationGroup',
    tbValidator(
      'query',
      Type.Object({
        ReplicationGroupId: Type.String(),
        ReplicationGroupDescription: Type.String(),
        GlobalReplicationGroupId: Type.Optional(Type.String()),
        PrimaryClusterId: Type.Optional(Type.String()),
        AutomaticFailoverEnabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        MultiAZEnabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        NumCacheClusters: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        PreferredCacheClusterAZs: Type.Optional(
          Type.Array(Type.Intersect([StringSchema, Type.Any()])),
        ),
        NumNodeGroups: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ReplicasPerNodeGroup: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NodeGroupConfiguration: Type.Optional(
          Type.Array(
            Type.Intersect([
              Type.Object(
                {
                  NodeGroupId: Type.Optional(
                    Type.Intersect([
                      AllowedNodeGroupIdSchema,
                      Type.Any({
                        description:
                          'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
                      }),
                    ]),
                  ),
                  Slots: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({
                        description:
                          '<p>A string that specifies the keyspace for a particular node group. Keyspaces range from 0 to 16,383. The string is in the format <code>startkey-endkey</code>.</p> <p>Example: <code>"0-3999"</code> </p>',
                      }),
                    ]),
                  ),
                  ReplicaCount: Type.Optional(
                    Type.Intersect([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Any({
                        description: 'The number of read replica nodes in this node group (shard).',
                      }),
                    ]),
                  ),
                  PrimaryAvailabilityZone: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({
                        description:
                          'The Availability Zone where the primary node of this node group (shard) is launched.',
                      }),
                    ]),
                  ),
                  ReplicaAvailabilityZones: Type.Optional(
                    Type.Intersect([
                      AvailabilityZonesListSchema,
                      Type.Any({
                        description:
                          'A list of Availability Zones to be used for the read replicas. The number of Availability Zones in this list must match the value of <code>ReplicaCount</code> or <code>ReplicasPerNodeGroup</code> if not specified.',
                      }),
                    ]),
                  ),
                  PrimaryOutpostArn: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({ description: 'The outpost ARN of the primary node.' }),
                    ]),
                  ),
                  ReplicaOutpostArns: Type.Optional(
                    Type.Intersect([
                      OutpostArnsListSchema,
                      Type.Any({ description: 'The outpost ARN of the node replicas.' }),
                    ]),
                  ),
                },
                {
                  description:
                    'Node group (shard) configuration options. Each node group (shard) configuration has the following: <code>Slots</code>, <code>PrimaryAvailabilityZone</code>, <code>ReplicaAvailabilityZones</code>, <code>ReplicaCount</code>.',
                },
              ),
              Type.Any(),
            ]),
          ),
        ),
        CacheNodeType: Type.Optional(Type.String()),
        Engine: Type.Optional(Type.String()),
        EngineVersion: Type.Optional(Type.String()),
        CacheParameterGroupName: Type.Optional(Type.String()),
        CacheSubnetGroupName: Type.Optional(Type.String()),
        CacheSecurityGroupNames: Type.Optional(
          Type.Array(Type.Intersect([StringSchema, Type.Any()])),
        ),
        SecurityGroupIds: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        Tags: Type.Optional(Type.Array(Type.Intersect([TagSchema, Type.Any()]))),
        SnapshotArns: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        SnapshotName: Type.Optional(Type.String()),
        PreferredMaintenanceWindow: Type.Optional(Type.String()),
        Port: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NotificationTopicArn: Type.Optional(Type.String()),
        AutoMinorVersionUpgrade: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        SnapshotRetentionLimit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        SnapshotWindow: Type.Optional(Type.String()),
        AuthToken: Type.Optional(Type.String()),
        TransitEncryptionEnabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        AtRestEncryptionEnabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        KmsKeyId: Type.Optional(Type.String()),
        UserGroupIds: Type.Optional(Type.Array(UserGroupIdSchema, { minItems: 1 })),
        LogDeliveryConfigurations: Type.Optional(
          Type.Array(
            Type.Intersect([
              Type.Object(
                {
                  LogType: Type.Optional(
                    Type.Intersect([
                      LogTypeSchema,
                      Type.Any({
                        description:
                          'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
                      }),
                    ]),
                  ),
                  DestinationType: Type.Optional(
                    Type.Intersect([
                      DestinationTypeSchema,
                      Type.Any({
                        description:
                          'Specify either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code> as the destination type.',
                      }),
                    ]),
                  ),
                  DestinationDetails: Type.Optional(
                    Type.Intersect([
                      DestinationDetailsSchema,
                      Type.Any({
                        description:
                          'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
                      }),
                    ]),
                  ),
                  LogFormat: Type.Optional(
                    Type.Intersect([
                      LogFormatSchema,
                      Type.Any({ description: 'Specifies either JSON or TEXT' }),
                    ]),
                  ),
                  Enabled: Type.Optional(
                    Type.Intersect([
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      Type.Any({
                        description:
                          'Specify if log delivery is enabled. Default <code>true</code>.',
                      }),
                    ]),
                  ),
                },
                { description: 'Specifies the destination, format and type of the logs. ' },
              ),
              Type.Any(),
            ]),
          ),
        ),
        DataTieringEnabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        NetworkType: Type.Optional(
          Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6'), Type.Literal('dual_stack')]),
        ),
        IpDiscovery: Type.Optional(Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6')])),
        TransitEncryptionMode: Type.Optional(
          Type.Union([Type.Literal('preferred'), Type.Literal('required')]),
        ),
        ClusterMode: Type.Optional(
          Type.Union([
            Type.Literal('enabled'),
            Type.Literal('disabled'),
            Type.Literal('compatible'),
          ]),
        ),
        Action: Type.Literal('CreateReplicationGroup'),
        Version: Type.Literal('2015-02-02'),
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
    '/#Action=CreateReplicationGroup',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateReplicationGroup'),
        Version: Type.Literal('2015-02-02'),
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
