import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidDBInstanceStateFaultSchema,
  TagSchema,
  DBSnapshotNotFoundFaultSchema,
  DBClusterSnapshotNotFoundFaultSchema,
  InvalidDBClusterSnapshotStateFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  InvalidDBSnapshotStateFaultSchema,
  OptionGroupNotFoundFaultSchema,
  DBClusterParameterGroupNotFoundFaultSchema,
  DBClusterQuotaExceededFaultSchema,
  StringSchema,
  DBClusterAlreadyExistsFaultSchema,
  InsufficientStorageClusterCapacityFaultSchema,
  StorageQuotaExceededFaultSchema,
  DBSubnetGroupNotFoundFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidSubnetSchema,
  DomainNotFoundFaultSchema,
  RestoreDBClusterFromSnapshotResultSchema,
  InsufficientDBClusterCapacityFaultSchema,
  InvalidRestoreFaultSchema,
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

export const actionRestoreDbClusterFromSnapshotHandler = new Hono()
  .get(
    '/#Action=RestoreDBClusterFromSnapshot',
    describeRoute({
      operationId: 'GET_RestoreDBClusterFromSnapshot',
      description:
        '<p>Creates a new DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>The target DB cluster is created from the source snapshot with a default configuration. If you don\'t specify a security group, the new DB cluster is associated with the default security group.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <code>CreateDBInstance</code> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterFromSnapshot</code> action has completed and the DB cluster is available.</p> </note> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(RestoreDBClusterFromSnapshotResultSchema)),
            },
          },
        },
        '480': {
          description: 'DBClusterAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterAlreadyExistsFaultSchema)) },
          },
        },
        '481': {
          description: 'DBClusterQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterQuotaExceededFaultSchema)) },
          },
        },
        '482': {
          description: 'StorageQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StorageQuotaExceededFaultSchema)) },
          },
        },
        '483': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)) },
          },
        },
        '484': {
          description: 'DBSnapshotNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSnapshotNotFoundFaultSchema)) },
          },
        },
        '485': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InsufficientDBClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientDBClusterCapacityFaultSchema)),
            },
          },
        },
        '487': {
          description: 'InsufficientStorageClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientStorageClusterCapacityFaultSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidDBSnapshotStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBSnapshotStateFaultSchema)) },
          },
        },
        '489': {
          description: 'InvalidDBClusterSnapshotStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBClusterSnapshotStateFaultSchema)),
            },
          },
        },
        '490': {
          description: 'StorageQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StorageQuotaExceededFaultSchema)) },
          },
        },
        '491': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '492': {
          description: 'InvalidRestoreFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidRestoreFaultSchema)) },
          },
        },
        '493': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)) },
          },
        },
        '494': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '495': {
          description: 'OptionGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(OptionGroupNotFoundFaultSchema)) },
          },
        },
        '496': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)) },
          },
        },
        '497': {
          description: 'DomainNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DomainNotFoundFaultSchema)) },
          },
        },
        '498': {
          description: 'DBClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBClusterParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '499': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          AvailabilityZones: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
          DBClusterIdentifier: Type.String(),
          SnapshotIdentifier: Type.String(),
          Engine: Type.String(),
          EngineVersion: Type.Optional(Type.String()),
          Port: Type.Optional(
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
          DBSubnetGroupName: Type.Optional(Type.String()),
          DatabaseName: Type.Optional(Type.String()),
          OptionGroupName: Type.Optional(Type.String()),
          VpcSecurityGroupIds: Type.Optional(
            Type.Array(Type.Intersect([StringSchema, Type.Any()])),
          ),
          Tags: Type.Optional(
            Type.Array(Type.Intersect([TagSchema, Type.Any()]), {
              description:
                'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            }),
          ),
          KmsKeyId: Type.Optional(Type.String()),
          EnableIAMDatabaseAuthentication: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          BacktrackWindow: Type.Optional(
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
          EnableCloudwatchLogsExports: Type.Optional(Type.Array(StringSchema)),
          EngineMode: Type.Optional(Type.String()),
          ScalingConfiguration: Type.Optional(
            Type.Object(
              {
                MinCapacity: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({
                      description:
                        '<p>The minimum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The minimum capacity must be less than or equal to the maximum capacity.</p>',
                    }),
                  ]),
                ),
                MaxCapacity: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({
                      description:
                        '<p>The maximum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The maximum capacity must be greater than or equal to the minimum capacity.</p>',
                    }),
                  ]),
                ),
                AutoPause: Type.Optional(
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
                        "<p>A value that indicates whether to allow or disallow automatic pause for an Aurora DB cluster in <code>serverless</code> DB engine mode. A DB cluster can be paused only when it's idle (it has no connections).</p> <note> <p>If a DB cluster is paused for more than seven days, the DB cluster might be backed up with a snapshot. In this case, the DB cluster is restored when there is a request to connect to it.</p> </note>",
                    }),
                  ]),
                ),
                SecondsUntilAutoPause: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({
                      description:
                        '<p>The time, in seconds, before an Aurora DB cluster in <code>serverless</code> mode is paused.</p> <p>Specify a value between 300 and 86,400 seconds.</p>',
                    }),
                  ]),
                ),
                TimeoutAction: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>The action to take when the timeout is reached, either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.</p> <p> <code>ForceApplyCapacityChange</code> sets the capacity to the specified value as soon as possible.</p> <p> <code>RollbackCapacityChange</code>, the default, ignores the capacity change if a scaling point isn\'t found in the timeout period.</p> <important> <p>If you specify <code>ForceApplyCapacityChange</code>, connections that prevent Aurora Serverless v1 from finding a scaling point might be dropped.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.how-it-works.html#aurora-serverless.how-it-works.auto-scaling"> Autoscaling for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
                    }),
                  ]),
                ),
                SecondsBeforeTimeout: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({
                      description:
                        '<p>The amount of time, in seconds, that Aurora Serverless v1 tries to find a scaling point to perform seamless scaling before enforcing the timeout action. The default is 300.</p> <p>Specify a value between 60 and 600 seconds.</p>',
                    }),
                  ]),
                ),
              },
              {
                description:
                  '<p>Contains the scaling configuration of an Aurora Serverless v1 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
              },
            ),
          ),
          DBClusterParameterGroupName: Type.Optional(Type.String()),
          DeletionProtection: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          CopyTagsToSnapshot: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Domain: Type.Optional(Type.String()),
          DomainIAMRoleName: Type.Optional(Type.String()),
          DBClusterInstanceClass: Type.Optional(Type.String()),
          StorageType: Type.Optional(Type.String()),
          Iops: Type.Optional(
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
          PubliclyAccessible: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ServerlessV2ScalingConfiguration: Type.Optional(
            Type.Object(
              {
                MinCapacity: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({
                      description:
                        'The minimum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 8, 8.5, 9, and so on. The smallest value that you can use is 0.5.',
                    }),
                  ]),
                ),
                MaxCapacity: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({
                      description:
                        'The maximum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 40, 40.5, 41, and so on. The largest value that you can use is 128.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  '<p>Contains the scaling configuration of an Aurora Serverless v2 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html">Using Amazon Aurora Serverless v2</a> in the <i>Amazon Aurora User Guide</i>.</p>',
              },
            ),
          ),
          NetworkType: Type.Optional(Type.String()),
          Action: Type.Literal('RestoreDBClusterFromSnapshot'),
          Version: Type.Literal('2014-10-31'),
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
    '/#Action=RestoreDBClusterFromSnapshot',
    describeRoute({
      operationId: 'POST_RestoreDBClusterFromSnapshot',
      description:
        '<p>Creates a new DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>The target DB cluster is created from the source snapshot with a default configuration. If you don\'t specify a security group, the new DB cluster is associated with the default security group.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <code>CreateDBInstance</code> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterFromSnapshot</code> action has completed and the DB cluster is available.</p> </note> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(RestoreDBClusterFromSnapshotResultSchema)),
            },
          },
        },
        '480': {
          description: 'DBClusterAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterAlreadyExistsFaultSchema)) },
          },
        },
        '481': {
          description: 'DBClusterQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterQuotaExceededFaultSchema)) },
          },
        },
        '482': {
          description: 'StorageQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StorageQuotaExceededFaultSchema)) },
          },
        },
        '483': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)) },
          },
        },
        '484': {
          description: 'DBSnapshotNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSnapshotNotFoundFaultSchema)) },
          },
        },
        '485': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InsufficientDBClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientDBClusterCapacityFaultSchema)),
            },
          },
        },
        '487': {
          description: 'InsufficientStorageClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientStorageClusterCapacityFaultSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidDBSnapshotStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBSnapshotStateFaultSchema)) },
          },
        },
        '489': {
          description: 'InvalidDBClusterSnapshotStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBClusterSnapshotStateFaultSchema)),
            },
          },
        },
        '490': {
          description: 'StorageQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StorageQuotaExceededFaultSchema)) },
          },
        },
        '491': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '492': {
          description: 'InvalidRestoreFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidRestoreFaultSchema)) },
          },
        },
        '493': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)) },
          },
        },
        '494': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '495': {
          description: 'OptionGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(OptionGroupNotFoundFaultSchema)) },
          },
        },
        '496': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)) },
          },
        },
        '497': {
          description: 'DomainNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DomainNotFoundFaultSchema)) },
          },
        },
        '498': {
          description: 'DBClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBClusterParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '499': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('RestoreDBClusterFromSnapshot'),
          Version: Type.Literal('2014-10-31'),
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
