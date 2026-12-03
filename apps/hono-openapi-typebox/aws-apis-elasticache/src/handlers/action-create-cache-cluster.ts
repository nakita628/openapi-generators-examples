import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSchema,
  CacheParameterGroupNotFoundFaultSchema,
  CacheSecurityGroupNotFoundFaultSchema,
  CacheSubnetGroupNotFoundFaultSchema,
  InvalidReplicationGroupStateFaultSchema,
  ReplicationGroupNotFoundFaultSchema,
  TagQuotaPerResourceExceededSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  StringSchema,
  CreateCacheClusterResultSchema,
  CacheClusterAlreadyExistsFaultSchema,
  InsufficientCacheClusterCapacityFaultSchema,
  ClusterQuotaForCustomerExceededFaultSchema,
  NodeQuotaForClusterExceededFaultSchema,
  NodeQuotaForCustomerExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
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

export const actionCreateCacheClusterHandler = new Hono()
  .get(
    '/#Action=CreateCacheCluster',
    describeRoute({
      operationId: 'GET_CreateCacheCluster',
      description:
        '<p>Creates a cluster. All nodes in the cluster run the same protocol-compliant cache engine software, either Memcached or Redis.</p> <p>This operation is not supported for Redis (cluster mode enabled) clusters.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateCacheClusterResultSchema)) },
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
          description: 'CacheClusterAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheClusterAlreadyExistsFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientCacheClusterCapacityFaultSchema)),
            },
          },
        },
        '484': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '485': {
          description: 'CacheSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'ClusterQuotaForCustomerExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterQuotaForCustomerExceededFaultSchema)),
            },
          },
        },
        '487': {
          description: 'NodeQuotaForClusterExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NodeQuotaForClusterExceededFaultSchema)),
            },
          },
        },
        '488': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NodeQuotaForCustomerExceededFaultSchema)),
            },
          },
        },
        '489': {
          description: 'CacheParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '491': {
          description: 'TagQuotaPerResourceExceeded',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagQuotaPerResourceExceededSchema)) },
          },
        },
        '492': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '493': {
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
          PreferredOutpostArns: Type.Optional(
            Type.Array(Type.Intersect([StringSchema, Type.Any()])),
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
    '/#Action=CreateCacheCluster',
    describeRoute({
      operationId: 'POST_CreateCacheCluster',
      description:
        '<p>Creates a cluster. All nodes in the cluster run the same protocol-compliant cache engine software, either Memcached or Redis.</p> <p>This operation is not supported for Redis (cluster mode enabled) clusters.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateCacheClusterResultSchema)) },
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
          description: 'CacheClusterAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheClusterAlreadyExistsFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientCacheClusterCapacityFaultSchema)),
            },
          },
        },
        '484': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '485': {
          description: 'CacheSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'ClusterQuotaForCustomerExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterQuotaForCustomerExceededFaultSchema)),
            },
          },
        },
        '487': {
          description: 'NodeQuotaForClusterExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NodeQuotaForClusterExceededFaultSchema)),
            },
          },
        },
        '488': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NodeQuotaForCustomerExceededFaultSchema)),
            },
          },
        },
        '489': {
          description: 'CacheParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '491': {
          description: 'TagQuotaPerResourceExceeded',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagQuotaPerResourceExceededSchema)) },
          },
        },
        '492': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '493': {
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
          Action: Type.Literal('CreateCacheCluster'),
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
