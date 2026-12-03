import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBInstanceNotFoundFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  TagSchema,
  DBSecurityGroupNotFoundFaultSchema,
  DBParameterGroupNotFoundFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  OptionGroupNotFoundFaultSchema,
  InstanceQuotaExceededFaultSchema,
  StringSchema,
  StorageQuotaExceededFaultSchema,
  DBSubnetGroupNotFoundFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidSubnetSchema,
  DBSubnetGroupDoesNotCoverEnoughAZsSchema,
  DomainNotFoundFaultSchema,
  ProcessorFeatureSchema,
  DBInstanceAlreadyExistsFaultSchema,
  InsufficientDBInstanceCapacityFaultSchema,
  ProvisionedIopsNotAvailableInAZFaultSchema,
  StorageTypeNotSupportedFaultSchema,
  AuthorizationNotFoundFaultSchema,
  BackupPolicyNotFoundFaultSchema,
  NetworkTypeNotSupportedSchema,
  DBInstanceAutomatedBackupNotFoundFaultSchema,
  InvalidRestoreFaultSchema,
  RestoreDBInstanceToPointInTimeResultSchema,
  PointInTimeRestoreNotEnabledFaultSchema,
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

export const actionRestoreDbInstanceToPointInTimeHandler = new Hono()
  .get(
    '/#Action=RestoreDBInstanceToPointInTime',
    describeRoute({
      operationId: 'GET_RestoreDBInstanceToPointInTime',
      description:
        "<p>Restores a DB instance to an arbitrary point in time. You can restore to any point in time before the time identified by the LatestRestorableTime property. You can restore to a point up to the number of days specified by the BackupRetentionPeriod property.</p> <p>The target database is created with most of the original configuration, but in a system-selected Availability Zone, with the default security group, the default subnet group, and the default DB parameter group. By default, the new DB instance is created as a single-AZ deployment except when the instance is a SQL Server instance that has an option group that is associated with mirroring; in this case, the instance becomes a mirrored deployment and not a single-AZ deployment.</p> <note> <p>This command doesn't apply to Aurora MySQL and Aurora PostgreSQL. For Aurora, use <code>RestoreDBClusterToPointInTime</code>.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(RestoreDBInstanceToPointInTimeResultSchema)),
            },
          },
        },
        '480': {
          description: 'DBInstanceAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBInstanceAlreadyExistsFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBInstanceNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'InstanceQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InstanceQuotaExceededFaultSchema)) },
          },
        },
        '483': {
          description: 'InsufficientDBInstanceCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientDBInstanceCapacityFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)) },
          },
        },
        '485': {
          description: 'PointInTimeRestoreNotEnabledFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PointInTimeRestoreNotEnabledFaultSchema)),
            },
          },
        },
        '486': {
          description: 'StorageQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StorageQuotaExceededFaultSchema)) },
          },
        },
        '487': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '488': {
          description: 'InvalidRestoreFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidRestoreFaultSchema)) },
          },
        },
        '489': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)) },
          },
        },
        '490': {
          description: 'DBSubnetGroupDoesNotCoverEnoughAZs',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSubnetGroupDoesNotCoverEnoughAZsSchema)),
            },
          },
        },
        '491': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '492': {
          description: 'ProvisionedIopsNotAvailableInAZFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ProvisionedIopsNotAvailableInAZFaultSchema)),
            },
          },
        },
        '493': {
          description: 'OptionGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(OptionGroupNotFoundFaultSchema)) },
          },
        },
        '494': {
          description: 'StorageTypeNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(StorageTypeNotSupportedFaultSchema)),
            },
          },
        },
        '495': {
          description: 'AuthorizationNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationNotFoundFaultSchema)) },
          },
        },
        '496': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)) },
          },
        },
        '497': {
          description: 'DBSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '498': {
          description: 'DomainNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DomainNotFoundFaultSchema)) },
          },
        },
        '499': {
          description: 'BackupPolicyNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(BackupPolicyNotFoundFaultSchema)) },
          },
        },
        '500': {
          description: 'DBParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '501': {
          description: 'DBInstanceAutomatedBackupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBInstanceAutomatedBackupNotFoundFaultSchema)),
            },
          },
        },
        '502': {
          description: 'NetworkTypeNotSupported',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NetworkTypeNotSupportedSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SourceDBInstanceIdentifier: Type.Optional(Type.String()),
          TargetDBInstanceIdentifier: Type.String(),
          RestoreTime: Type.Optional(Type.String({ format: 'date-time' })),
          UseLatestRestorableTime: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          DBInstanceClass: Type.Optional(Type.String()),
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
          AvailabilityZone: Type.Optional(Type.String()),
          DBSubnetGroupName: Type.Optional(Type.String()),
          MultiAZ: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          AutoMinorVersionUpgrade: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          LicenseModel: Type.Optional(Type.String()),
          DBName: Type.Optional(Type.String()),
          Engine: Type.Optional(Type.String()),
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
          OptionGroupName: Type.Optional(Type.String()),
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
          Tags: Type.Optional(
            Type.Array(Type.Intersect([TagSchema, Type.Any()]), {
              description:
                'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            }),
          ),
          StorageType: Type.Optional(Type.String()),
          TdeCredentialArn: Type.Optional(Type.String()),
          TdeCredentialPassword: Type.Optional(Type.String()),
          VpcSecurityGroupIds: Type.Optional(
            Type.Array(Type.Intersect([StringSchema, Type.Any()])),
          ),
          Domain: Type.Optional(Type.String()),
          DomainIAMRoleName: Type.Optional(Type.String()),
          DomainFqdn: Type.Optional(Type.String()),
          DomainOu: Type.Optional(Type.String()),
          DomainAuthSecretArn: Type.Optional(Type.String()),
          DomainDnsIps: Type.Optional(Type.Array(StringSchema)),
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
          EnableCloudwatchLogsExports: Type.Optional(Type.Array(StringSchema)),
          ProcessorFeatures: Type.Optional(
            Type.Array(Type.Intersect([ProcessorFeatureSchema, Type.Any()])),
          ),
          UseDefaultProcessorFeatures: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          DBParameterGroupName: Type.Optional(Type.String()),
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
          SourceDbiResourceId: Type.Optional(Type.String()),
          MaxAllocatedStorage: Type.Optional(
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
          SourceDBInstanceAutomatedBackupsArn: Type.Optional(Type.String()),
          EnableCustomerOwnedIp: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          CustomIamInstanceProfile: Type.Optional(Type.String()),
          BackupTarget: Type.Optional(Type.String()),
          NetworkType: Type.Optional(Type.String()),
          StorageThroughput: Type.Optional(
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
          AllocatedStorage: Type.Optional(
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
          Action: Type.Literal('RestoreDBInstanceToPointInTime'),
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
    '/#Action=RestoreDBInstanceToPointInTime',
    describeRoute({
      operationId: 'POST_RestoreDBInstanceToPointInTime',
      description:
        "<p>Restores a DB instance to an arbitrary point in time. You can restore to any point in time before the time identified by the LatestRestorableTime property. You can restore to a point up to the number of days specified by the BackupRetentionPeriod property.</p> <p>The target database is created with most of the original configuration, but in a system-selected Availability Zone, with the default security group, the default subnet group, and the default DB parameter group. By default, the new DB instance is created as a single-AZ deployment except when the instance is a SQL Server instance that has an option group that is associated with mirroring; in this case, the instance becomes a mirrored deployment and not a single-AZ deployment.</p> <note> <p>This command doesn't apply to Aurora MySQL and Aurora PostgreSQL. For Aurora, use <code>RestoreDBClusterToPointInTime</code>.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(RestoreDBInstanceToPointInTimeResultSchema)),
            },
          },
        },
        '480': {
          description: 'DBInstanceAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBInstanceAlreadyExistsFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBInstanceNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'InstanceQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InstanceQuotaExceededFaultSchema)) },
          },
        },
        '483': {
          description: 'InsufficientDBInstanceCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientDBInstanceCapacityFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)) },
          },
        },
        '485': {
          description: 'PointInTimeRestoreNotEnabledFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PointInTimeRestoreNotEnabledFaultSchema)),
            },
          },
        },
        '486': {
          description: 'StorageQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StorageQuotaExceededFaultSchema)) },
          },
        },
        '487': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '488': {
          description: 'InvalidRestoreFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidRestoreFaultSchema)) },
          },
        },
        '489': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)) },
          },
        },
        '490': {
          description: 'DBSubnetGroupDoesNotCoverEnoughAZs',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSubnetGroupDoesNotCoverEnoughAZsSchema)),
            },
          },
        },
        '491': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '492': {
          description: 'ProvisionedIopsNotAvailableInAZFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ProvisionedIopsNotAvailableInAZFaultSchema)),
            },
          },
        },
        '493': {
          description: 'OptionGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(OptionGroupNotFoundFaultSchema)) },
          },
        },
        '494': {
          description: 'StorageTypeNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(StorageTypeNotSupportedFaultSchema)),
            },
          },
        },
        '495': {
          description: 'AuthorizationNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationNotFoundFaultSchema)) },
          },
        },
        '496': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)) },
          },
        },
        '497': {
          description: 'DBSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '498': {
          description: 'DomainNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DomainNotFoundFaultSchema)) },
          },
        },
        '499': {
          description: 'BackupPolicyNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(BackupPolicyNotFoundFaultSchema)) },
          },
        },
        '500': {
          description: 'DBParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '501': {
          description: 'DBInstanceAutomatedBackupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBInstanceAutomatedBackupNotFoundFaultSchema)),
            },
          },
        },
        '502': {
          description: 'NetworkTypeNotSupported',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NetworkTypeNotSupportedSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('RestoreDBInstanceToPointInTime'),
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
