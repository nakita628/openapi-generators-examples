import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CacheClusterNotFoundFaultSchema,
  CacheParameterGroupNotFoundFaultSchema,
  CacheSecurityGroupNotFoundFaultSchema,
  InvalidReplicationGroupStateFaultSchema,
  ReplicationGroupNotFoundFaultSchema,
  UserGroupNotFoundFaultSchema,
  InvalidCacheSecurityGroupStateFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  StringSchema,
  InsufficientCacheClusterCapacityFaultSchema,
  NodeQuotaForClusterExceededFaultSchema,
  NodeQuotaForCustomerExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  UserGroupIdSchema,
  InvalidCacheClusterStateFaultSchema,
  InvalidUserGroupStateFaultSchema,
  InvalidKMSKeyFaultSchema,
  ModifyReplicationGroupResultSchema,
  DestinationDetailsSchema,
  DestinationTypeSchema,
  LogTypeSchema,
  LogFormatSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const actionModifyReplicationGroupHandler = new Hono()
  .get(
    '/#Action=ModifyReplicationGroup',
    describeRoute({
      operationId: 'GET_ModifyReplicationGroup',
      description:
        '<p>Modifies the settings for a replication group.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/scaling-redis-cluster-mode-enabled.html">Scaling for Amazon ElastiCache for Redis (cluster mode enabled)</a> in the ElastiCache User Guide</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyReplicationGroupShardConfiguration.html">ModifyReplicationGroupShardConfiguration</a> in the ElastiCache API Reference</p> </li> </ul> <note> <p>This operation is valid for Redis only.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyReplicationGroupResultSchema)),
            },
          },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReplicationGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidReplicationGroupStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidUserGroupStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidUserGroupStateFaultSchema)) },
          },
        },
        '483': {
          description: 'UserGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserGroupNotFoundFaultSchema)) },
          },
        },
        '484': {
          description: 'InvalidCacheClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCacheClusterStateFaultSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidCacheSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCacheSecurityGroupStateFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientCacheClusterCapacityFaultSchema)),
            },
          },
        },
        '487': {
          description: 'CacheClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CacheClusterNotFoundFaultSchema)) },
          },
        },
        '488': {
          description: 'NodeQuotaForClusterExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NodeQuotaForClusterExceededFaultSchema)),
            },
          },
        },
        '489': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NodeQuotaForCustomerExceededFaultSchema)),
            },
          },
        },
        '490': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '491': {
          description: 'CacheParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '492': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '493': {
          description: 'InvalidKMSKeyFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidKMSKeyFaultSchema)) },
          },
        },
        '494': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '495': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ReplicationGroupId: Type.String(),
          ReplicationGroupDescription: Type.Optional(Type.String()),
          PrimaryClusterId: Type.Optional(Type.String()),
          SnapshottingClusterId: Type.Optional(Type.String()),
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
          NodeGroupId: Type.Optional(Type.String()),
          CacheSecurityGroupNames: Type.Optional(
            Type.Array(Type.Intersect([StringSchema, Type.Any()])),
          ),
          SecurityGroupIds: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
          PreferredMaintenanceWindow: Type.Optional(Type.String()),
          NotificationTopicArn: Type.Optional(Type.String()),
          CacheParameterGroupName: Type.Optional(Type.String()),
          NotificationTopicStatus: Type.Optional(Type.String()),
          ApplyImmediately: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          EngineVersion: Type.Optional(Type.String()),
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
          CacheNodeType: Type.Optional(Type.String()),
          AuthToken: Type.Optional(Type.String()),
          AuthTokenUpdateStrategy: Type.Optional(
            Type.Union([Type.Literal('SET'), Type.Literal('ROTATE'), Type.Literal('DELETE')]),
          ),
          UserGroupIdsToAdd: Type.Optional(Type.Array(UserGroupIdSchema)),
          UserGroupIdsToRemove: Type.Optional(Type.Array(UserGroupIdSchema)),
          RemoveUserGroups: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
          IpDiscovery: Type.Optional(Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6')])),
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
          Action: Type.Literal('ModifyReplicationGroup'),
          Version: Type.Literal('2015-02-02'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyReplicationGroup',
    describeRoute({
      operationId: 'POST_ModifyReplicationGroup',
      description:
        '<p>Modifies the settings for a replication group.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/scaling-redis-cluster-mode-enabled.html">Scaling for Amazon ElastiCache for Redis (cluster mode enabled)</a> in the ElastiCache User Guide</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyReplicationGroupShardConfiguration.html">ModifyReplicationGroupShardConfiguration</a> in the ElastiCache API Reference</p> </li> </ul> <note> <p>This operation is valid for Redis only.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyReplicationGroupResultSchema)),
            },
          },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReplicationGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidReplicationGroupStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidUserGroupStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidUserGroupStateFaultSchema)) },
          },
        },
        '483': {
          description: 'UserGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserGroupNotFoundFaultSchema)) },
          },
        },
        '484': {
          description: 'InvalidCacheClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCacheClusterStateFaultSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidCacheSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCacheSecurityGroupStateFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientCacheClusterCapacityFaultSchema)),
            },
          },
        },
        '487': {
          description: 'CacheClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CacheClusterNotFoundFaultSchema)) },
          },
        },
        '488': {
          description: 'NodeQuotaForClusterExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NodeQuotaForClusterExceededFaultSchema)),
            },
          },
        },
        '489': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NodeQuotaForCustomerExceededFaultSchema)),
            },
          },
        },
        '490': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '491': {
          description: 'CacheParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '492': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '493': {
          description: 'InvalidKMSKeyFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidKMSKeyFaultSchema)) },
          },
        },
        '494': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '495': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyReplicationGroup'),
          Version: Type.Literal('2015-02-02'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
