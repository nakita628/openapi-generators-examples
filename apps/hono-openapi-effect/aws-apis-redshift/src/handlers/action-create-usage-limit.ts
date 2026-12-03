import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  UnsupportedOperationFaultSchema,
  ClusterNotFoundFaultSchema,
  InvalidClusterStateFaultSchema,
  LimitExceededFaultSchema,
  TagSchema,
  TagLimitExceededFaultSchema,
  UsageLimitSchema,
  UsageLimitAlreadyExistsFaultSchema,
  InvalidUsageLimitFaultSchema,
} from '../components'

export const actionCreateUsageLimitHandler = new Hono()
  .get(
    '/#Action=CreateUsageLimit',
    describeRoute({
      operationId: 'GET_CreateUsageLimit',
      description:
        'Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UsageLimitSchema)) },
          },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '483': {
          description: 'UsageLimitAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UsageLimitAlreadyExistsFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidUsageLimitFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidUsageLimitFaultSchema)),
            },
          },
        },
        '485': {
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TagLimitExceededFaultSchema)),
            },
          },
        },
        '486': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClusterIdentifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          FeatureType: Schema.Literals([
            'spectrum',
            'concurrency-scaling',
            'cross-region-datasharing',
          ]),
          LimitType: Schema.Literals(['time', 'data-scanned']),
          Amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Period: Schema.optionalKey(Schema.Literals(['daily', 'weekly', 'monthly'])),
          BreachAction: Schema.optionalKey(Schema.Literals(['log', 'emit-metric', 'disable'])),
          Tags: Schema.optionalKey(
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
                    const M0 = TagSchema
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
          Action: Schema.Literal('CreateUsageLimit'),
          Version: Schema.Literal('2012-12-01'),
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
    '/#Action=CreateUsageLimit',
    describeRoute({
      operationId: 'POST_CreateUsageLimit',
      description:
        'Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UsageLimitSchema)) },
          },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '483': {
          description: 'UsageLimitAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UsageLimitAlreadyExistsFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidUsageLimitFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidUsageLimitFaultSchema)),
            },
          },
        },
        '485': {
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TagLimitExceededFaultSchema)),
            },
          },
        },
        '486': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateUsageLimit'),
          Version: Schema.Literal('2012-12-01'),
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
