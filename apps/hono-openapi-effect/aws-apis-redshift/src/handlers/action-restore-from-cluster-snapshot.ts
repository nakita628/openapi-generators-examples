import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ReservedNodeNotFoundFaultSchema,
  InvalidReservedNodeStateFaultSchema,
  ReservedNodeAlreadyMigratedFaultSchema,
  ReservedNodeOfferingNotFoundFaultSchema,
  UnsupportedOperationFaultSchema,
  DependentServiceUnavailableFaultSchema,
  ReservedNodeAlreadyExistsFaultSchema,
  ClusterSecurityGroupNotFoundFaultSchema,
  StringSchema,
  ClusterSnapshotNotFoundFaultSchema,
  DependentServiceRequestThrottlingFaultSchema,
  InvalidClusterSnapshotStateFaultSchema,
  LimitExceededFaultSchema,
  ClusterAlreadyExistsFaultSchema,
  InsufficientClusterCapacityFaultSchema,
  ClusterParameterGroupNotFoundFaultSchema,
  ClusterQuotaExceededFaultSchema,
  NumberOfNodesQuotaExceededFaultSchema,
  NumberOfNodesPerClusterLimitExceededFaultSchema,
  ClusterSubnetGroupNotFoundFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidClusterSubnetGroupStateFaultSchema,
  InvalidSubnetSchema,
  UnauthorizedOperationSchema,
  HsmClientCertificateNotFoundFaultSchema,
  HsmConfigurationNotFoundFaultSchema,
  InvalidElasticIpFaultSchema,
  TagLimitExceededFaultSchema,
  InvalidTagFaultSchema,
  InvalidClusterTrackFaultSchema,
  SnapshotScheduleNotFoundFaultSchema,
  AccessToSnapshotDeniedFaultSchema,
  RestoreFromClusterSnapshotResultSchema,
  InvalidRestoreFaultSchema,
} from '../components'

export const actionRestoreFromClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=RestoreFromClusterSnapshot',
    describeRoute({
      operationId: 'GET_RestoreFromClusterSnapshot',
      description:
        '<p>Creates a new cluster from a snapshot. By default, Amazon Redshift creates the resulting cluster with the same configuration as the original cluster from which the snapshot was created, except that the new cluster is created with the default cluster security and parameter groups. After Amazon Redshift creates the cluster, you can use the <a>ModifyCluster</a> API to associate a different security group and different parameter group with the restored cluster. If you are using a DS node type, you can also choose to change to another DS node type of the same size during restore.</p> <p>If you restore a cluster into a VPC, you must provide a cluster subnet group where you want the cluster restored.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RestoreFromClusterSnapshotResultSchema)),
            },
          },
        },
        '480': {
          description: 'AccessToSnapshotDeniedFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AccessToSnapshotDeniedFaultSchema)),
            },
          },
        },
        '481': {
          description: 'ClusterAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterAlreadyExistsFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'ClusterQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterQuotaExceededFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InsufficientClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientClusterCapacityFaultSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidClusterSnapshotStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterSnapshotStateFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidRestoreFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidRestoreFaultSchema)) },
          },
        },
        '487': {
          description: 'NumberOfNodesQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NumberOfNodesQuotaExceededFaultSchema)),
            },
          },
        },
        '488': {
          description: 'NumberOfNodesPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(NumberOfNodesPerClusterLimitExceededFaultSchema),
              ),
            },
          },
        },
        '489': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidClusterSubnetGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidClusterSubnetGroupStateFaultSchema),
              ),
            },
          },
        },
        '491': {
          description: 'InvalidSubnet',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetSchema)) },
          },
        },
        '492': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '493': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationSchema)),
            },
          },
        },
        '494': {
          description: 'HsmClientCertificateNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(HsmClientCertificateNotFoundFaultSchema)),
            },
          },
        },
        '495': {
          description: 'HsmConfigurationNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(HsmConfigurationNotFoundFaultSchema)),
            },
          },
        },
        '496': {
          description: 'InvalidElasticIpFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidElasticIpFaultSchema)),
            },
          },
        },
        '497': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '498': {
          description: 'ClusterSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '499': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '500': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DependentServiceRequestThrottlingFaultSchema),
              ),
            },
          },
        },
        '501': {
          description: 'InvalidClusterTrackFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterTrackFaultSchema)),
            },
          },
        },
        '502': {
          description: 'SnapshotScheduleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotScheduleNotFoundFaultSchema)),
            },
          },
        },
        '503': {
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TagLimitExceededFaultSchema)),
            },
          },
        },
        '504': {
          description: 'InvalidTagFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidTagFaultSchema)) },
          },
        },
        '505': {
          description: 'ReservedNodeNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeNotFoundFaultSchema)),
            },
          },
        },
        '506': {
          description: 'InvalidReservedNodeStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidReservedNodeStateFaultSchema)),
            },
          },
        },
        '507': {
          description: 'ReservedNodeAlreadyMigratedFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeAlreadyMigratedFaultSchema)),
            },
          },
        },
        '508': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeOfferingNotFoundFaultSchema)),
            },
          },
        },
        '509': {
          description: 'DependentServiceUnavailableFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DependentServiceUnavailableFaultSchema)),
            },
          },
        },
        '510': {
          description: 'ReservedNodeAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeAlreadyExistsFaultSchema)),
            },
          },
        },
        '511': {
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
          SnapshotIdentifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          SnapshotArn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          SnapshotClusterIdentifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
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
          AvailabilityZone: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          AllowVersionUpgrade: Schema.optionalKey(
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
          ClusterSubnetGroupName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          PubliclyAccessible: Schema.optionalKey(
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
          OwnerAccount: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          HsmClientCertificateIdentifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          HsmConfigurationIdentifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          ElasticIp: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          ClusterParameterGroupName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          ClusterSecurityGroups: Schema.optionalKey(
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
          PreferredMaintenanceWindow: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          AutomatedSnapshotRetentionPeriod: Schema.optionalKey(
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
          ManualSnapshotRetentionPeriod: Schema.optionalKey(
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
          KmsKeyId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          NodeType: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          EnhancedVpcRouting: Schema.optionalKey(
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
          AdditionalInfo: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          IamRoles: Schema.optionalKey(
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
          MaintenanceTrackName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          SnapshotScheduleIdentifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          NumberOfNodes: Schema.optionalKey(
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
          AvailabilityZoneRelocation: Schema.optionalKey(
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
          AquaConfigurationStatus: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled', 'auto']),
          ),
          DefaultIamRoleArn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          ReservedNodeId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          TargetReservedNodeOfferingId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          Encrypted: Schema.optionalKey(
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
          Action: Schema.Literal('RestoreFromClusterSnapshot'),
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
    '/#Action=RestoreFromClusterSnapshot',
    describeRoute({
      operationId: 'POST_RestoreFromClusterSnapshot',
      description:
        '<p>Creates a new cluster from a snapshot. By default, Amazon Redshift creates the resulting cluster with the same configuration as the original cluster from which the snapshot was created, except that the new cluster is created with the default cluster security and parameter groups. After Amazon Redshift creates the cluster, you can use the <a>ModifyCluster</a> API to associate a different security group and different parameter group with the restored cluster. If you are using a DS node type, you can also choose to change to another DS node type of the same size during restore.</p> <p>If you restore a cluster into a VPC, you must provide a cluster subnet group where you want the cluster restored.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RestoreFromClusterSnapshotResultSchema)),
            },
          },
        },
        '480': {
          description: 'AccessToSnapshotDeniedFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AccessToSnapshotDeniedFaultSchema)),
            },
          },
        },
        '481': {
          description: 'ClusterAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterAlreadyExistsFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'ClusterQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterQuotaExceededFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InsufficientClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientClusterCapacityFaultSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidClusterSnapshotStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterSnapshotStateFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidRestoreFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidRestoreFaultSchema)) },
          },
        },
        '487': {
          description: 'NumberOfNodesQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NumberOfNodesQuotaExceededFaultSchema)),
            },
          },
        },
        '488': {
          description: 'NumberOfNodesPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(NumberOfNodesPerClusterLimitExceededFaultSchema),
              ),
            },
          },
        },
        '489': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidClusterSubnetGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidClusterSubnetGroupStateFaultSchema),
              ),
            },
          },
        },
        '491': {
          description: 'InvalidSubnet',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetSchema)) },
          },
        },
        '492': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '493': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationSchema)),
            },
          },
        },
        '494': {
          description: 'HsmClientCertificateNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(HsmClientCertificateNotFoundFaultSchema)),
            },
          },
        },
        '495': {
          description: 'HsmConfigurationNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(HsmConfigurationNotFoundFaultSchema)),
            },
          },
        },
        '496': {
          description: 'InvalidElasticIpFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidElasticIpFaultSchema)),
            },
          },
        },
        '497': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '498': {
          description: 'ClusterSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '499': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '500': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DependentServiceRequestThrottlingFaultSchema),
              ),
            },
          },
        },
        '501': {
          description: 'InvalidClusterTrackFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterTrackFaultSchema)),
            },
          },
        },
        '502': {
          description: 'SnapshotScheduleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotScheduleNotFoundFaultSchema)),
            },
          },
        },
        '503': {
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TagLimitExceededFaultSchema)),
            },
          },
        },
        '504': {
          description: 'InvalidTagFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidTagFaultSchema)) },
          },
        },
        '505': {
          description: 'ReservedNodeNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeNotFoundFaultSchema)),
            },
          },
        },
        '506': {
          description: 'InvalidReservedNodeStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidReservedNodeStateFaultSchema)),
            },
          },
        },
        '507': {
          description: 'ReservedNodeAlreadyMigratedFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeAlreadyMigratedFaultSchema)),
            },
          },
        },
        '508': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeOfferingNotFoundFaultSchema)),
            },
          },
        },
        '509': {
          description: 'DependentServiceUnavailableFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DependentServiceUnavailableFaultSchema)),
            },
          },
        },
        '510': {
          description: 'ReservedNodeAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeAlreadyExistsFaultSchema)),
            },
          },
        },
        '511': {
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
          Action: Schema.Literal('RestoreFromClusterSnapshot'),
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
