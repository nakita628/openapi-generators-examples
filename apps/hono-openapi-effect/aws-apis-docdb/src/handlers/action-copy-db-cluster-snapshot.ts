import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TagSchema,
  InvalidDBClusterStateFaultSchema,
  CopyDBClusterSnapshotResultSchema,
  DBClusterSnapshotAlreadyExistsFaultSchema,
  DBClusterSnapshotNotFoundFaultSchema,
  InvalidDBClusterSnapshotStateFaultSchema,
  SnapshotQuotaExceededFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
} from '../components'

export const actionCopyDbClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=CopyDBClusterSnapshot',
    describeRoute({
      operationId: 'GET_CopyDBClusterSnapshot',
      description:
        '<p>Copies a snapshot of a cluster.</p> <p>To copy a cluster snapshot from a shared manual cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared cluster snapshot. You can only copy a shared DB cluster snapshot, whether encrypted or not, in the same Amazon Web Services Region.</p> <p>To cancel the copy operation after it is in progress, delete the target cluster snapshot identified by <code>TargetDBClusterSnapshotIdentifier</code> while that cluster snapshot is in the <i>copying</i> status.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CopyDBClusterSnapshotResultSchema)),
            },
          },
        },
        '480': {
          description: 'DBClusterSnapshotAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DBClusterSnapshotAlreadyExistsFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterStateFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidDBClusterSnapshotStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterSnapshotStateFaultSchema)),
            },
          },
        },
        '484': {
          description: 'SnapshotQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotQuotaExceededFaultSchema)),
            },
          },
        },
        '485': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SourceDBClusterSnapshotIdentifier: Schema.String,
          TargetDBClusterSnapshotIdentifier: Schema.String,
          KmsKeyId: Schema.optionalKey(Schema.String),
          PreSignedUrl: Schema.optionalKey(Schema.String),
          CopyTags: Schema.optionalKey(
            Schema.String.check(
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
          Action: Schema.Literal('CopyDBClusterSnapshot'),
          Version: Schema.Literal('2014-10-31'),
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
    '/#Action=CopyDBClusterSnapshot',
    describeRoute({
      operationId: 'POST_CopyDBClusterSnapshot',
      description:
        '<p>Copies a snapshot of a cluster.</p> <p>To copy a cluster snapshot from a shared manual cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared cluster snapshot. You can only copy a shared DB cluster snapshot, whether encrypted or not, in the same Amazon Web Services Region.</p> <p>To cancel the copy operation after it is in progress, delete the target cluster snapshot identified by <code>TargetDBClusterSnapshotIdentifier</code> while that cluster snapshot is in the <i>copying</i> status.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CopyDBClusterSnapshotResultSchema)),
            },
          },
        },
        '480': {
          description: 'DBClusterSnapshotAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DBClusterSnapshotAlreadyExistsFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterStateFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidDBClusterSnapshotStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterSnapshotStateFaultSchema)),
            },
          },
        },
        '484': {
          description: 'SnapshotQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotQuotaExceededFaultSchema)),
            },
          },
        },
        '485': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CopyDBClusterSnapshot'),
          Version: Schema.Literal('2014-10-31'),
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
