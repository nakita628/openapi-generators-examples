import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CacheClusterNotFoundFaultSchema,
  CacheParameterGroupNotFoundFaultSchema,
  CacheSecurityGroupNotFoundFaultSchema,
  InvalidCacheSecurityGroupStateFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  StringSchema,
  InsufficientCacheClusterCapacityFaultSchema,
  NodeQuotaForClusterExceededFaultSchema,
  NodeQuotaForCustomerExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidCacheClusterStateFaultSchema,
  ModifyCacheClusterResultSchema,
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

export const actionModifyCacheClusterHandler = new Hono()
  .get(
    '/#Action=ModifyCacheCluster',
    describeRoute({
      operationId: 'GET_ModifyCacheCluster',
      description:
        'Modifies the settings for a cluster. You can use this operation to change one or more cluster configuration parameters by specifying the parameters and the new values.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ModifyCacheClusterResultSchema)) },
          },
        },
        '480': {
          description: 'InvalidCacheClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCacheClusterStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidCacheSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCacheSecurityGroupStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientCacheClusterCapacityFaultSchema)),
            },
          },
        },
        '483': {
          description: 'CacheClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CacheClusterNotFoundFaultSchema)) },
          },
        },
        '484': {
          description: 'NodeQuotaForClusterExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NodeQuotaForClusterExceededFaultSchema)),
            },
          },
        },
        '485': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NodeQuotaForCustomerExceededFaultSchema)),
            },
          },
        },
        '486': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '487': {
          description: 'CacheParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '489': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '490': {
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
          CacheNodeIdsToRemove: Type.Optional(
            Type.Array(Type.Intersect([StringSchema, Type.Any()])),
          ),
          AZMode: Type.Optional(Type.Union([Type.Literal('single-az'), Type.Literal('cross-az')])),
          NewAvailabilityZones: Type.Optional(
            Type.Array(Type.Intersect([StringSchema, Type.Any()])),
          ),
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
          Action: Type.Literal('ModifyCacheCluster'),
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
    '/#Action=ModifyCacheCluster',
    describeRoute({
      operationId: 'POST_ModifyCacheCluster',
      description:
        'Modifies the settings for a cluster. You can use this operation to change one or more cluster configuration parameters by specifying the parameters and the new values.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ModifyCacheClusterResultSchema)) },
          },
        },
        '480': {
          description: 'InvalidCacheClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCacheClusterStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidCacheSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCacheSecurityGroupStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientCacheClusterCapacityFaultSchema)),
            },
          },
        },
        '483': {
          description: 'CacheClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CacheClusterNotFoundFaultSchema)) },
          },
        },
        '484': {
          description: 'NodeQuotaForClusterExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NodeQuotaForClusterExceededFaultSchema)),
            },
          },
        },
        '485': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NodeQuotaForCustomerExceededFaultSchema)),
            },
          },
        },
        '486': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '487': {
          description: 'CacheParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '489': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '490': {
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
          Action: Type.Literal('ModifyCacheCluster'),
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
