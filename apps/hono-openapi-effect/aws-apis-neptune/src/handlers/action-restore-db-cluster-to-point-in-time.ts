import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  TagSchema,
  DBClusterSnapshotNotFoundFaultSchema,
  InvalidDBClusterSnapshotStateFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  StringSchema,
  DBClusterAlreadyExistsFaultSchema,
  InsufficientStorageClusterCapacityFaultSchema,
  DBClusterQuotaExceededFaultSchema,
  StorageQuotaExceededFaultSchema,
  DBSubnetGroupNotFoundFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidSubnetSchema,
  DBClusterParameterGroupNotFoundFaultSchema,
  OptionGroupNotFoundFaultSchema,
  InsufficientDBClusterCapacityFaultSchema,
  InvalidDBSnapshotStateFaultSchema,
  InvalidRestoreFaultSchema,
  RestoreDBClusterToPointInTimeResultSchema,
} from '../components'

export const actionRestoreDbClusterToPointInTimeHandler = new Hono()
  .get(
    '/#Action=RestoreDBClusterToPointInTime',
    describeRoute({
      operationId: 'GET_RestoreDBClusterToPointInTime',
      description:
        '<p>Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <a>CreateDBInstance</a> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterToPointInTime</code> action has completed and the DB cluster is available.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(RestoreDBClusterToPointInTimeResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'DBClusterAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterAlreadyExistsFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBClusterQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterQuotaExceededFaultSchema)),
            },
          },
        },
        '483': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '485': {
          description: 'InsufficientDBClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientDBClusterCapacityFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InsufficientStorageClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientStorageClusterCapacityFaultSchema),
              ),
            },
          },
        },
        '487': {
          description: 'InvalidDBClusterSnapshotStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterSnapshotStateFaultSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterStateFaultSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidDBSnapshotStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBSnapshotStateFaultSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidRestoreFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidRestoreFaultSchema)) },
          },
        },
        '491': {
          description: 'InvalidSubnet',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetSchema)) },
          },
        },
        '492': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)),
            },
          },
        },
        '493': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)),
            },
          },
        },
        '494': {
          description: 'OptionGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OptionGroupNotFoundFaultSchema)),
            },
          },
        },
        '495': {
          description: 'StorageQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(StorageQuotaExceededFaultSchema)),
            },
          },
        },
        '496': {
          description: 'DBClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DBClusterParameterGroupNotFoundFaultSchema),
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
          DBClusterIdentifier: Schema.String,
          RestoreType: Schema.optionalKey(Schema.String),
          SourceDBClusterIdentifier: Schema.String,
          RestoreToTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          UseLatestRestorableTime: Schema.optionalKey(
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
          Port: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          DBSubnetGroupName: Schema.optionalKey(Schema.String),
          OptionGroupName: Schema.optionalKey(Schema.String),
          VpcSecurityGroupIds: Schema.optionalKey(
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
          KmsKeyId: Schema.optionalKey(Schema.String),
          EnableIAMDatabaseAuthentication: Schema.optionalKey(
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
          EnableCloudwatchLogsExports: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(StringSchema)),
            ),
          ),
          DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
          DeletionProtection: Schema.optionalKey(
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
          ServerlessV2ScalingConfiguration: Schema.optionalKey(
            Schema.Struct({
              MinCapacity: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              MaxCapacity: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
                        }),
                      )(input),
                    ),
                  ),
              ),
            }).annotate({
              description:
                '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
            }),
          ),
          Action: Schema.Literal('RestoreDBClusterToPointInTime'),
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
    '/#Action=RestoreDBClusterToPointInTime',
    describeRoute({
      operationId: 'POST_RestoreDBClusterToPointInTime',
      description:
        '<p>Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <a>CreateDBInstance</a> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterToPointInTime</code> action has completed and the DB cluster is available.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(RestoreDBClusterToPointInTimeResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'DBClusterAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterAlreadyExistsFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBClusterQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterQuotaExceededFaultSchema)),
            },
          },
        },
        '483': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '485': {
          description: 'InsufficientDBClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientDBClusterCapacityFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InsufficientStorageClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientStorageClusterCapacityFaultSchema),
              ),
            },
          },
        },
        '487': {
          description: 'InvalidDBClusterSnapshotStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterSnapshotStateFaultSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterStateFaultSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidDBSnapshotStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBSnapshotStateFaultSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidRestoreFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidRestoreFaultSchema)) },
          },
        },
        '491': {
          description: 'InvalidSubnet',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetSchema)) },
          },
        },
        '492': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)),
            },
          },
        },
        '493': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)),
            },
          },
        },
        '494': {
          description: 'OptionGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OptionGroupNotFoundFaultSchema)),
            },
          },
        },
        '495': {
          description: 'StorageQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(StorageQuotaExceededFaultSchema)),
            },
          },
        },
        '496': {
          description: 'DBClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DBClusterParameterGroupNotFoundFaultSchema),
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
          Action: Schema.Literal('RestoreDBClusterToPointInTime'),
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
