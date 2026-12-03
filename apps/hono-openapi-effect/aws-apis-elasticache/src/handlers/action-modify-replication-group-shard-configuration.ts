import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  InvalidReplicationGroupStateFaultSchema,
  ReplicationGroupNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  StringSchema,
  InsufficientCacheClusterCapacityFaultSchema,
  NodeQuotaForCustomerExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidCacheClusterStateFaultSchema,
  NodeGroupsPerReplicationGroupQuotaExceededFaultSchema,
  InvalidKMSKeyFaultSchema,
  ModifyReplicationGroupShardConfigurationResultSchema,
  AllowedNodeGroupIdSchema,
} from '../components'

export const actionModifyReplicationGroupShardConfigurationHandler = new Hono()
  .get(
    '/#Action=ModifyReplicationGroupShardConfiguration',
    describeRoute({
      operationId: 'GET_ModifyReplicationGroupShardConfiguration',
      description:
        "Modifies a replication group's shards (node groups) by allowing you to add shards, remove shards, or rebalance the keyspaces among existing shards.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ModifyReplicationGroupShardConfigurationResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReplicationGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidReplicationGroupStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidCacheClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidCacheClusterStateFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientCacheClusterCapacityFaultSchema),
              ),
            },
          },
        },
        '485': {
          description: 'NodeGroupsPerReplicationGroupQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(NodeGroupsPerReplicationGroupQuotaExceededFaultSchema),
              ),
            },
          },
        },
        '486': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NodeQuotaForCustomerExceededFaultSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidKMSKeyFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidKMSKeyFaultSchema)) },
          },
        },
        '488': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReplicationGroupId: Schema.String,
          NodeGroupCount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          ApplyImmediately: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          ReshardingConfiguration: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    NodeGroupId: Schema.optionalKey(
                      (() => {
                        const M0 = AllowedNodeGroupIdSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
                        })
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })(),
                    ),
                    PreferredAvailabilityZones: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            (() => {
                              const M0 = StringSchema
                              const M1 = Schema.Unknown
                              const isAll = (
                                input: unknown,
                              ): input is typeof M0.Type & typeof M1.Type =>
                                Schema.is(M0)(input) && Schema.is(M1)(input)
                              return Schema.Unknown.pipe(
                                Schema.decodeTo(Schema.declare(isAll), {
                                  decode: SchemaGetter.transformEffect((input) =>
                                    Effect.all([
                                      Schema.decodeUnknownEffect(M0)(input),
                                      Schema.decodeUnknownEffect(M1)(input),
                                    ]).pipe(
                                      Effect.mapError((error) => error.issue),
                                      Effect.flatMap((values) => {
                                        const merged = values.every(
                                          (value) =>
                                            typeof value === 'object' &&
                                            value !== null &&
                                            !Array.isArray(value),
                                        )
                                          ? Object.assign({}, ...values)
                                          : values[0]
                                        return isAll(merged)
                                          ? Effect.succeed(merged)
                                          : Effect.fail(
                                              new SchemaIssue.InvalidValue(undefined, merged),
                                            )
                                      }),
                                    ),
                                  ),
                                  encode: SchemaGetter.passthrough({ strict: false }),
                                }),
                              )
                            })(),
                          ),
                        ),
                      ).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                'A list of preferred availability zones for the nodes in this cluster.',
                            }),
                          )(input),
                        ),
                      ),
                    ),
                  })
                    .annotate({
                      description:
                        'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster.',
                    })
                    .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
                ),
              ),
            ),
          ),
          NodeGroupsToRemove: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  (() => {
                    const M0 = AllowedNodeGroupIdSchema
                    const M1 = Schema.Unknown
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            ),
          ),
          NodeGroupsToRetain: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  (() => {
                    const M0 = AllowedNodeGroupIdSchema
                    const M1 = Schema.Unknown
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            ),
          ),
          Action: Schema.Literal('ModifyReplicationGroupShardConfiguration'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyReplicationGroupShardConfiguration',
    describeRoute({
      operationId: 'POST_ModifyReplicationGroupShardConfiguration',
      description:
        "Modifies a replication group's shards (node groups) by allowing you to add shards, remove shards, or rebalance the keyspaces among existing shards.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ModifyReplicationGroupShardConfigurationResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReplicationGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidReplicationGroupStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidCacheClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidCacheClusterStateFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientCacheClusterCapacityFaultSchema),
              ),
            },
          },
        },
        '485': {
          description: 'NodeGroupsPerReplicationGroupQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(NodeGroupsPerReplicationGroupQuotaExceededFaultSchema),
              ),
            },
          },
        },
        '486': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NodeQuotaForCustomerExceededFaultSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidKMSKeyFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidKMSKeyFaultSchema)) },
          },
        },
        '488': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyReplicationGroupShardConfiguration'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
