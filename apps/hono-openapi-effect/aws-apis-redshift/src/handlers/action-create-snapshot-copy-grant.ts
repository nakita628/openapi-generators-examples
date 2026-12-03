import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DependentServiceRequestThrottlingFaultSchema,
  LimitExceededFaultSchema,
  TagSchema,
  TagLimitExceededFaultSchema,
  InvalidTagFaultSchema,
  CreateSnapshotCopyGrantResultSchema,
  SnapshotCopyGrantAlreadyExistsFaultSchema,
  SnapshotCopyGrantQuotaExceededFaultSchema,
} from '../components'

export const actionCreateSnapshotCopyGrantHandler = new Hono()
  .get(
    '/#Action=CreateSnapshotCopyGrant',
    describeRoute({
      operationId: 'GET_CreateSnapshotCopyGrant',
      description:
        '<p>Creates a snapshot copy grant that permits Amazon Redshift to use an encrypted symmetric key from Key Management Service (KMS) to encrypt copied snapshots in a destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateSnapshotCopyGrantResultSchema)),
            },
          },
        },
        '480': {
          description: 'SnapshotCopyGrantAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SnapshotCopyGrantAlreadyExistsFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'SnapshotCopyGrantQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SnapshotCopyGrantQuotaExceededFaultSchema),
              ),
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
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TagLimitExceededFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidTagFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidTagFaultSchema)) },
          },
        },
        '485': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DependentServiceRequestThrottlingFaultSchema),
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
          SnapshotCopyGrantName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          KmsKeyId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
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
          Action: Schema.Literal('CreateSnapshotCopyGrant'),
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
    '/#Action=CreateSnapshotCopyGrant',
    describeRoute({
      operationId: 'POST_CreateSnapshotCopyGrant',
      description:
        '<p>Creates a snapshot copy grant that permits Amazon Redshift to use an encrypted symmetric key from Key Management Service (KMS) to encrypt copied snapshots in a destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateSnapshotCopyGrantResultSchema)),
            },
          },
        },
        '480': {
          description: 'SnapshotCopyGrantAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SnapshotCopyGrantAlreadyExistsFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'SnapshotCopyGrantQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SnapshotCopyGrantQuotaExceededFaultSchema),
              ),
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
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TagLimitExceededFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidTagFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidTagFaultSchema)) },
          },
        },
        '485': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DependentServiceRequestThrottlingFaultSchema),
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
          Action: Schema.Literal('CreateSnapshotCopyGrant'),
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
