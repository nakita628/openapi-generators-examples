import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'text/xml': { schema: resolver(RestoreDBInstanceFromS3ResultSchema) } },
        },
        '480': {
          description: 'DBInstanceAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBInstanceAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'InsufficientDBInstanceCapacityFault',
          content: { 'text/xml': { schema: resolver(InsufficientDBInstanceCapacityFaultSchema) } },
        },
        '482': {
          description: 'DBParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNotFoundFaultSchema) } },
        },
        '483': {
          description: 'DBSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSecurityGroupNotFoundFaultSchema) } },
        },
        '484': {
          description: 'InstanceQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(InstanceQuotaExceededFaultSchema) } },
        },
        '485': {
          description: 'StorageQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(StorageQuotaExceededFaultSchema) } },
        },
        '486': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
        '487': {
          description: 'DBSubnetGroupDoesNotCoverEnoughAZs',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupDoesNotCoverEnoughAZsSchema) } },
        },
        '488': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '489': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '490': {
          description: 'InvalidS3BucketFault',
          content: { 'text/xml': { schema: resolver(InvalidS3BucketFaultSchema) } },
        },
        '491': {
          description: 'ProvisionedIopsNotAvailableInAZFault',
          content: { 'text/xml': { schema: resolver(ProvisionedIopsNotAvailableInAZFaultSchema) } },
        },
        '492': {
          description: 'OptionGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(OptionGroupNotFoundFaultSchema) } },
        },
        '493': {
          description: 'StorageTypeNotSupportedFault',
          content: { 'text/xml': { schema: resolver(StorageTypeNotSupportedFaultSchema) } },
        },
        '494': {
          description: 'AuthorizationNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthorizationNotFoundFaultSchema) } },
        },
        '495': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
        '496': {
          description: 'BackupPolicyNotFoundFault',
          content: { 'text/xml': { schema: resolver(BackupPolicyNotFoundFaultSchema) } },
        },
        '497': {
          description: 'NetworkTypeNotSupported',
          content: { 'text/xml': { schema: resolver(NetworkTypeNotSupportedSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBName: v.optional(v.string()),
        DBInstanceIdentifier: v.string(),
        AllocatedStorage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        DBInstanceClass: v.string(),
        Engine: v.string(),
        MasterUsername: v.optional(v.string()),
        MasterUserPassword: v.optional(v.string()),
        DBSecurityGroups: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        VpcSecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        AvailabilityZone: v.optional(v.string()),
        DBSubnetGroupName: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        DBParameterGroupName: v.optional(v.string()),
        BackupRetentionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        PreferredBackupWindow: v.optional(v.string()),
        Port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        MultiAZ: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        EngineVersion: v.optional(v.string()),
        AutoMinorVersionUpgrade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        LicenseModel: v.optional(v.string()),
        Iops: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        OptionGroupName: v.optional(v.string()),
        PubliclyAccessible: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.intersect([TagSchema, v.any()])),
            ),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        StorageType: v.optional(v.string()),
        StorageEncrypted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        KmsKeyId: v.optional(v.string()),
        CopyTagsToSnapshot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        MonitoringInterval: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        MonitoringRoleArn: v.optional(v.string()),
        EnableIAMDatabaseAuthentication: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        SourceEngine: v.string(),
        SourceEngineVersion: v.string(),
        S3BucketName: v.string(),
        S3Prefix: v.optional(v.string()),
        S3IngestionRoleArn: v.string(),
        EnablePerformanceInsights: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        PerformanceInsightsKMSKeyId: v.optional(v.string()),
        PerformanceInsightsRetentionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        EnableCloudwatchLogsExports: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        ProcessorFeatures: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([ProcessorFeatureSchema, v.any()])),
          ),
        ),
        UseDefaultProcessorFeatures: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        DeletionProtection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        MaxAllocatedStorage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        NetworkType: v.optional(v.string()),
        StorageThroughput: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ManageMasterUserPassword: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        MasterUserSecretKmsKeyId: v.optional(v.string()),
        Action: v.literal('RestoreDBInstanceFromS3'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
          content: { 'text/xml': { schema: resolver(RestoreDBInstanceFromS3ResultSchema) } },
        },
        '480': {
          description: 'DBInstanceAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBInstanceAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'InsufficientDBInstanceCapacityFault',
          content: { 'text/xml': { schema: resolver(InsufficientDBInstanceCapacityFaultSchema) } },
        },
        '482': {
          description: 'DBParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNotFoundFaultSchema) } },
        },
        '483': {
          description: 'DBSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSecurityGroupNotFoundFaultSchema) } },
        },
        '484': {
          description: 'InstanceQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(InstanceQuotaExceededFaultSchema) } },
        },
        '485': {
          description: 'StorageQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(StorageQuotaExceededFaultSchema) } },
        },
        '486': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
        '487': {
          description: 'DBSubnetGroupDoesNotCoverEnoughAZs',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupDoesNotCoverEnoughAZsSchema) } },
        },
        '488': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '489': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '490': {
          description: 'InvalidS3BucketFault',
          content: { 'text/xml': { schema: resolver(InvalidS3BucketFaultSchema) } },
        },
        '491': {
          description: 'ProvisionedIopsNotAvailableInAZFault',
          content: { 'text/xml': { schema: resolver(ProvisionedIopsNotAvailableInAZFaultSchema) } },
        },
        '492': {
          description: 'OptionGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(OptionGroupNotFoundFaultSchema) } },
        },
        '493': {
          description: 'StorageTypeNotSupportedFault',
          content: { 'text/xml': { schema: resolver(StorageTypeNotSupportedFaultSchema) } },
        },
        '494': {
          description: 'AuthorizationNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthorizationNotFoundFaultSchema) } },
        },
        '495': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
        '496': {
          description: 'BackupPolicyNotFoundFault',
          content: { 'text/xml': { schema: resolver(BackupPolicyNotFoundFaultSchema) } },
        },
        '497': {
          description: 'NetworkTypeNotSupported',
          content: { 'text/xml': { schema: resolver(NetworkTypeNotSupportedSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('RestoreDBInstanceFromS3'), Version: v.literal('2014-10-31') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
