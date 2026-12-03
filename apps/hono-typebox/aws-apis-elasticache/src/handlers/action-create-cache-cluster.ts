import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        CacheClusterId: Type.String(),
        ReplicationGroupId: Type.Optional(Type.String()),
        AZMode: Type.Optional(Type.Union([Type.Literal('single-az'), Type.Literal('cross-az')])),
        PreferredAvailabilityZone: Type.Optional(Type.String()),
        PreferredAvailabilityZones: Type.Optional(
          Type.Array(Type.Intersect([StringSchema, Type.Any()])),
        ),
        NumCacheNodes: Type.Optional(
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
        OutpostMode: Type.Optional(
          Type.Union([Type.Literal('single-outpost'), Type.Literal('cross-outpost')]),
        ),
        PreferredOutpostArn: Type.Optional(Type.String()),
        PreferredOutpostArns: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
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
        NetworkType: Type.Optional(
          Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6'), Type.Literal('dual_stack')]),
        ),
        IpDiscovery: Type.Optional(Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6')])),
        Action: Type.Literal('CreateCacheCluster'),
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
    '/#Action=CreateCacheCluster',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateCacheCluster'),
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
