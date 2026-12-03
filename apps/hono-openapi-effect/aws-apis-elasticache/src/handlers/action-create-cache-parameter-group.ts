import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TagSchema,
  TagQuotaPerResourceExceededSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  CreateCacheParameterGroupResultSchema,
  CacheParameterGroupQuotaExceededFaultSchema,
  CacheParameterGroupAlreadyExistsFaultSchema,
  InvalidCacheParameterGroupStateFaultSchema,
} from '../components'

export const actionCreateCacheParameterGroupHandler = new Hono()
  .get(
    '/#Action=CreateCacheParameterGroup',
    describeRoute({
      operationId: 'GET_CreateCacheParameterGroup',
      description:
        '<p>Creates a new Amazon ElastiCache cache parameter group. An ElastiCache cache parameter group is a collection of parameters and their values that are applied to all of the nodes in any cluster or replication group using the CacheParameterGroup.</p> <p>A newly created CacheParameterGroup is an exact duplicate of the default parameter group for the CacheParameterGroupFamily. To customize the newly created CacheParameterGroup you can change the values of specific parameters. For more information, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyCacheParameterGroup.html">ModifyCacheParameterGroup</a> in the ElastiCache API Reference.</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/ParameterGroups.html">Parameters and Parameter Groups</a> in the ElastiCache User Guide.</p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCacheParameterGroupResultSchema)),
            },
          },
        },
        '480': {
          description: 'CacheParameterGroupQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CacheParameterGroupQuotaExceededFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'CacheParameterGroupAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CacheParameterGroupAlreadyExistsFaultSchema),
              ),
            },
          },
        },
        '482': {
          description: 'InvalidCacheParameterGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidCacheParameterGroupStateFaultSchema),
              ),
            },
          },
        },
        '483': {
          description: 'TagQuotaPerResourceExceeded',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TagQuotaPerResourceExceededSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '485': {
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
          CacheParameterGroupName: Schema.String,
          CacheParameterGroupFamily: Schema.String,
          Description: Schema.String,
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
          Action: Schema.Literal('CreateCacheParameterGroup'),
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
    '/#Action=CreateCacheParameterGroup',
    describeRoute({
      operationId: 'POST_CreateCacheParameterGroup',
      description:
        '<p>Creates a new Amazon ElastiCache cache parameter group. An ElastiCache cache parameter group is a collection of parameters and their values that are applied to all of the nodes in any cluster or replication group using the CacheParameterGroup.</p> <p>A newly created CacheParameterGroup is an exact duplicate of the default parameter group for the CacheParameterGroupFamily. To customize the newly created CacheParameterGroup you can change the values of specific parameters. For more information, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyCacheParameterGroup.html">ModifyCacheParameterGroup</a> in the ElastiCache API Reference.</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/ParameterGroups.html">Parameters and Parameter Groups</a> in the ElastiCache User Guide.</p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCacheParameterGroupResultSchema)),
            },
          },
        },
        '480': {
          description: 'CacheParameterGroupQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CacheParameterGroupQuotaExceededFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'CacheParameterGroupAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CacheParameterGroupAlreadyExistsFaultSchema),
              ),
            },
          },
        },
        '482': {
          description: 'InvalidCacheParameterGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidCacheParameterGroupStateFaultSchema),
              ),
            },
          },
        },
        '483': {
          description: 'TagQuotaPerResourceExceeded',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TagQuotaPerResourceExceededSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '485': {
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
          Action: Schema.Literal('CreateCacheParameterGroup'),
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
