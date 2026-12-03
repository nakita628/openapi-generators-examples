import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  StringSchema,
  GlobalReplicationGroupNotFoundFaultSchema,
  InvalidGlobalReplicationGroupStateFaultSchema,
  IncreaseNodeGroupsInGlobalReplicationGroupResultSchema,
  AllowedNodeGroupIdSchema,
} from '../components'

export const actionIncreaseNodeGroupsInGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    describeRoute({
      operationId: 'GET_IncreaseNodeGroupsInGlobalReplicationGroup',
      description: 'Increase the number of node groups in the Global datastore',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IncreaseNodeGroupsInGlobalReplicationGroupResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'GlobalReplicationGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalReplicationGroupNotFoundFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'InvalidGlobalReplicationGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidGlobalReplicationGroupStateFaultSchema),
              ),
            },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GlobalReplicationGroupId: Schema.String,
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
          RegionalConfigurations: Schema.optionalKey(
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
                    ReplicationGroupId: (() => {
                      const M0 = StringSchema
                      const M1 = Schema.Unknown.annotate({
                        description: 'The name of the secondary cluster',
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
                    ReplicationGroupRegion: (() => {
                      const M0 = StringSchema
                      const M1 = Schema.Unknown.annotate({
                        description: 'The Amazon region where the cluster is stored',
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
                    ReshardingConfiguration: Schema.Unknown.pipe(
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
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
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
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster. ',
                          }),
                        )(input),
                      ),
                    ),
                  })
                    .annotate({ description: 'A list of the replication groups ' })
                    .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
                ),
              ),
            ),
          ),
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
          Action: Schema.Literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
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
    '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    describeRoute({
      operationId: 'POST_IncreaseNodeGroupsInGlobalReplicationGroup',
      description: 'Increase the number of node groups in the Global datastore',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IncreaseNodeGroupsInGlobalReplicationGroupResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'GlobalReplicationGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GlobalReplicationGroupNotFoundFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'InvalidGlobalReplicationGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidGlobalReplicationGroupStateFaultSchema),
              ),
            },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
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
