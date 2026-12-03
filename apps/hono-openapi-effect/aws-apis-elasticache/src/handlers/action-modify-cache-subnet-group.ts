import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CacheSubnetGroupNotFoundFaultSchema,
  StringSchema,
  CacheSubnetQuotaExceededFaultSchema,
  InvalidSubnetSchema,
  SubnetNotAllowedFaultSchema,
  ModifyCacheSubnetGroupResultSchema,
  SubnetInUseSchema,
} from '../components'

export const actionModifyCacheSubnetGroupHandler = new Hono()
  .get(
    '/#Action=ModifyCacheSubnetGroup',
    describeRoute({
      operationId: 'GET_ModifyCacheSubnetGroup',
      description: 'Modifies an existing cache subnet group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ModifyCacheSubnetGroupResultSchema)),
            },
          },
        },
        '480': {
          description: 'CacheSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CacheSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'CacheSubnetQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CacheSubnetQuotaExceededFaultSchema)),
            },
          },
        },
        '482': {
          description: 'SubnetInUse',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SubnetInUseSchema)) },
          },
        },
        '483': {
          description: 'InvalidSubnet',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetSchema)) },
          },
        },
        '484': {
          description: 'SubnetNotAllowedFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SubnetNotAllowedFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CacheSubnetGroupName: Schema.String,
          CacheSubnetGroupDescription: Schema.optionalKey(Schema.String),
          SubnetIds: Schema.optionalKey(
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
          Action: Schema.Literal('ModifyCacheSubnetGroup'),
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
    '/#Action=ModifyCacheSubnetGroup',
    describeRoute({
      operationId: 'POST_ModifyCacheSubnetGroup',
      description: 'Modifies an existing cache subnet group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ModifyCacheSubnetGroupResultSchema)),
            },
          },
        },
        '480': {
          description: 'CacheSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CacheSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'CacheSubnetQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CacheSubnetQuotaExceededFaultSchema)),
            },
          },
        },
        '482': {
          description: 'SubnetInUse',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SubnetInUseSchema)) },
          },
        },
        '483': {
          description: 'InvalidSubnet',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetSchema)) },
          },
        },
        '484': {
          description: 'SubnetNotAllowedFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SubnetNotAllowedFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyCacheSubnetGroup'),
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
