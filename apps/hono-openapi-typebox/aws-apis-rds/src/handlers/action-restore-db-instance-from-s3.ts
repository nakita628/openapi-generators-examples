import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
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
  ProcessorFeatureSchema,
  DBInstanceAlreadyExistsFaultSchema,
  InsufficientDBInstanceCapacityFaultSchema,
  ProvisionedIopsNotAvailableInAZFaultSchema,
  StorageTypeNotSupportedFaultSchema,
  AuthorizationNotFoundFaultSchema,
  BackupPolicyNotFoundFaultSchema,
  NetworkTypeNotSupportedSchema,
  InvalidS3BucketFaultSchema,
  RestoreDBInstanceFromS3ResultSchema,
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

export const actionRestoreDbInstanceFromS3Handler = new Hono()
  .get(
    '/#Action=RestoreDBInstanceFromS3',
    describeRoute({
      operationId: 'GET_RestoreDBInstanceFromS3',
      description:
        '<p>Amazon Relational Database Service (Amazon RDS) supports importing MySQL databases by using backup files. You can create a backup of your on-premises database, store it on Amazon Simple Storage Service (Amazon S3), and then restore the backup file onto a new Amazon RDS DB instance running MySQL. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Procedural.Importing.html">Importing Data into an Amazon RDS MySQL DB Instance</a> in the <i>Amazon RDS User Guide.</i> </p> <p>This command doesn\'t apply to RDS Custom.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(RestoreDBInstanceFromS3ResultSchema)),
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
          description: 'InsufficientDBInstanceCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientDBInstanceCapacityFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'DBSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InstanceQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InstanceQuotaExceededFaultSchema)) },
          },
        },
        '485': {
          description: 'StorageQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StorageQuotaExceededFaultSchema)) },
          },
        },
        '486': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)) },
          },
        },
        '487': {
          description: 'DBSubnetGroupDoesNotCoverEnoughAZs',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSubnetGroupDoesNotCoverEnoughAZsSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '489': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '490': {
          description: 'InvalidS3BucketFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidS3BucketFaultSchema)) },
          },
        },
        '491': {
          description: 'ProvisionedIopsNotAvailableInAZFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ProvisionedIopsNotAvailableInAZFaultSchema)),
            },
          },
        },
        '492': {
          description: 'OptionGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(OptionGroupNotFoundFaultSchema)) },
          },
        },
        '493': {
          description: 'StorageTypeNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(StorageTypeNotSupportedFaultSchema)),
            },
          },
        },
        '494': {
          description: 'AuthorizationNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationNotFoundFaultSchema)) },
          },
        },
        '495': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)) },
          },
        },
        '496': {
          description: 'BackupPolicyNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(BackupPolicyNotFoundFaultSchema)) },
          },
        },
        '497': {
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
          DBName: Type.Optional(Type.String()),
          DBInstanceIdentifier: Type.String(),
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
          DBInstanceClass: Type.String(),
          Engine: Type.String(),
          MasterUsername: Type.Optional(Type.String()),
          MasterUserPassword: Type.Optional(Type.String()),
          DBSecurityGroups: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
          VpcSecurityGroupIds: Type.Optional(
            Type.Array(Type.Intersect([StringSchema, Type.Any()])),
          ),
          AvailabilityZone: Type.Optional(Type.String()),
          DBSubnetGroupName: Type.Optional(Type.String()),
          PreferredMaintenanceWindow: Type.Optional(Type.String()),
          DBParameterGroupName: Type.Optional(Type.String()),
          BackupRetentionPeriod: Type.Optional(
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
          PreferredBackupWindow: Type.Optional(Type.String()),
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
          EngineVersion: Type.Optional(Type.String()),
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
          Tags: Type.Optional(
            Type.Array(Type.Intersect([TagSchema, Type.Any()]), {
              description:
                'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            }),
          ),
          StorageType: Type.Optional(Type.String()),
          StorageEncrypted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          KmsKeyId: Type.Optional(Type.String()),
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
          MonitoringInterval: Type.Optional(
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
          MonitoringRoleArn: Type.Optional(Type.String()),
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
          SourceEngine: Type.String(),
          SourceEngineVersion: Type.String(),
          S3BucketName: Type.String(),
          S3Prefix: Type.Optional(Type.String()),
          S3IngestionRoleArn: Type.String(),
          EnablePerformanceInsights: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          PerformanceInsightsKMSKeyId: Type.Optional(Type.String()),
          PerformanceInsightsRetentionPeriod: Type.Optional(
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
          ManageMasterUserPassword: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          MasterUserSecretKmsKeyId: Type.Optional(Type.String()),
          Action: Type.Literal('RestoreDBInstanceFromS3'),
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
    '/#Action=RestoreDBInstanceFromS3',
    describeRoute({
      operationId: 'POST_RestoreDBInstanceFromS3',
      description:
        '<p>Amazon Relational Database Service (Amazon RDS) supports importing MySQL databases by using backup files. You can create a backup of your on-premises database, store it on Amazon Simple Storage Service (Amazon S3), and then restore the backup file onto a new Amazon RDS DB instance running MySQL. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Procedural.Importing.html">Importing Data into an Amazon RDS MySQL DB Instance</a> in the <i>Amazon RDS User Guide.</i> </p> <p>This command doesn\'t apply to RDS Custom.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(RestoreDBInstanceFromS3ResultSchema)),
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
          description: 'InsufficientDBInstanceCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientDBInstanceCapacityFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'DBSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InstanceQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InstanceQuotaExceededFaultSchema)) },
          },
        },
        '485': {
          description: 'StorageQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StorageQuotaExceededFaultSchema)) },
          },
        },
        '486': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)) },
          },
        },
        '487': {
          description: 'DBSubnetGroupDoesNotCoverEnoughAZs',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSubnetGroupDoesNotCoverEnoughAZsSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '489': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '490': {
          description: 'InvalidS3BucketFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidS3BucketFaultSchema)) },
          },
        },
        '491': {
          description: 'ProvisionedIopsNotAvailableInAZFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ProvisionedIopsNotAvailableInAZFaultSchema)),
            },
          },
        },
        '492': {
          description: 'OptionGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(OptionGroupNotFoundFaultSchema)) },
          },
        },
        '493': {
          description: 'StorageTypeNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(StorageTypeNotSupportedFaultSchema)),
            },
          },
        },
        '494': {
          description: 'AuthorizationNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationNotFoundFaultSchema)) },
          },
        },
        '495': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)) },
          },
        },
        '496': {
          description: 'BackupPolicyNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(BackupPolicyNotFoundFaultSchema)) },
          },
        },
        '497': {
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
          Action: Type.Literal('RestoreDBInstanceFromS3'),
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
