import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidDBClusterStateFaultSchema,
  DBInstanceNotFoundFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  DBSecurityGroupNotFoundFaultSchema,
  InvalidDBSecurityGroupStateFaultSchema,
  DBParameterGroupNotFoundFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  OptionGroupNotFoundFaultSchema,
  StringSchema,
  StorageQuotaExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  DomainNotFoundFaultSchema,
  ProcessorFeatureSchema,
  DBInstanceAlreadyExistsFaultSchema,
  InsufficientDBInstanceCapacityFaultSchema,
  ProvisionedIopsNotAvailableInAZFaultSchema,
  StorageTypeNotSupportedFaultSchema,
  AuthorizationNotFoundFaultSchema,
  BackupPolicyNotFoundFaultSchema,
  NetworkTypeNotSupportedSchema,
  CertificateNotFoundFaultSchema,
  ModifyDBInstanceResultSchema,
  DBUpgradeDependencyFailureFaultSchema,
} from '../components'

export const actionModifyDbInstanceHandler = new Hono()
  .get(
    '/#Action=ModifyDBInstance',
    describeRoute({
      operationId: 'GET_ModifyDBInstance',
      description:
        'Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call <code>DescribeValidDBInstanceModifications</code> before you call <code>ModifyDBInstance</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyDBInstanceResultSchema) } },
        },
        '480': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBSecurityGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSecurityGroupStateFaultSchema) } },
        },
        '482': {
          description: 'DBInstanceAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBInstanceAlreadyExistsFaultSchema) } },
        },
        '483': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '484': {
          description: 'DBSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSecurityGroupNotFoundFaultSchema) } },
        },
        '485': {
          description: 'DBParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNotFoundFaultSchema) } },
        },
        '486': {
          description: 'InsufficientDBInstanceCapacityFault',
          content: { 'text/xml': { schema: resolver(InsufficientDBInstanceCapacityFaultSchema) } },
        },
        '487': {
          description: 'StorageQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(StorageQuotaExceededFaultSchema) } },
        },
        '488': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '489': {
          description: 'ProvisionedIopsNotAvailableInAZFault',
          content: { 'text/xml': { schema: resolver(ProvisionedIopsNotAvailableInAZFaultSchema) } },
        },
        '490': {
          description: 'OptionGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(OptionGroupNotFoundFaultSchema) } },
        },
        '491': {
          description: 'DBUpgradeDependencyFailureFault',
          content: { 'text/xml': { schema: resolver(DBUpgradeDependencyFailureFaultSchema) } },
        },
        '492': {
          description: 'StorageTypeNotSupportedFault',
          content: { 'text/xml': { schema: resolver(StorageTypeNotSupportedFaultSchema) } },
        },
        '493': {
          description: 'AuthorizationNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthorizationNotFoundFaultSchema) } },
        },
        '494': {
          description: 'CertificateNotFoundFault',
          content: { 'text/xml': { schema: resolver(CertificateNotFoundFaultSchema) } },
        },
        '495': {
          description: 'DomainNotFoundFault',
          content: { 'text/xml': { schema: resolver(DomainNotFoundFaultSchema) } },
        },
        '496': {
          description: 'BackupPolicyNotFoundFault',
          content: { 'text/xml': { schema: resolver(BackupPolicyNotFoundFaultSchema) } },
        },
        '497': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
        '498': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '499': {
          description: 'NetworkTypeNotSupported',
          content: { 'text/xml': { schema: resolver(NetworkTypeNotSupportedSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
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
        DBInstanceClass: v.optional(v.string()),
        DBSubnetGroupName: v.optional(v.string()),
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
        ApplyImmediately: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        MasterUserPassword: v.optional(v.string()),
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
        PreferredMaintenanceWindow: v.optional(v.string()),
        MultiAZ: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        EngineVersion: v.optional(v.string()),
        AllowMajorVersionUpgrade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
        NewDBInstanceIdentifier: v.optional(v.string()),
        StorageType: v.optional(v.string()),
        TdeCredentialArn: v.optional(v.string()),
        TdeCredentialPassword: v.optional(v.string()),
        CACertificateIdentifier: v.optional(v.string()),
        Domain: v.optional(v.string()),
        DomainFqdn: v.optional(v.string()),
        DomainOu: v.optional(v.string()),
        DomainAuthSecretArn: v.optional(v.string()),
        DomainDnsIps: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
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
        DBPortNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        PubliclyAccessible: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        MonitoringRoleArn: v.optional(v.string()),
        DomainIAMRoleName: v.optional(v.string()),
        DisableDomain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        PromotionTier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        EnableIAMDatabaseAuthentication: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
        CloudwatchLogsExportConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EnableLogTypes: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(StringSchema),
                  ),
                  v.pipe(v.any(), v.description('The list of log types to enable.')),
                ]),
                DisableLogTypes: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(StringSchema),
                  ),
                  v.pipe(v.any(), v.description('The list of log types to disable.')),
                ]),
              }),
            ),
            v.description(
              '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the DB engine being used.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS DB instances, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
            ),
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
        CertificateRotationRestart: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ReplicaMode: v.optional(v.picklist(['open-read-only', 'mounted'])),
        EnableCustomerOwnedIp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        AwsBackupRecoveryPointArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\-]+:)?[a-z][a-z0-9\-]{0,255}$/,
            ),
            v.minCodePoints(43),
            v.maxCodePoints(350),
          ),
        ),
        AutomationMode: v.optional(v.picklist(['full', 'all-paused'])),
        ResumeFullAutomationModeMinutes: v.optional(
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
        RotateMasterUserPassword: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        MasterUserSecretKmsKeyId: v.optional(v.string()),
        Engine: v.optional(v.string()),
        Action: v.literal('ModifyDBInstance'),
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
    '/#Action=ModifyDBInstance',
    describeRoute({
      operationId: 'POST_ModifyDBInstance',
      description:
        'Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call <code>DescribeValidDBInstanceModifications</code> before you call <code>ModifyDBInstance</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyDBInstanceResultSchema) } },
        },
        '480': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBSecurityGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSecurityGroupStateFaultSchema) } },
        },
        '482': {
          description: 'DBInstanceAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBInstanceAlreadyExistsFaultSchema) } },
        },
        '483': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '484': {
          description: 'DBSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSecurityGroupNotFoundFaultSchema) } },
        },
        '485': {
          description: 'DBParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNotFoundFaultSchema) } },
        },
        '486': {
          description: 'InsufficientDBInstanceCapacityFault',
          content: { 'text/xml': { schema: resolver(InsufficientDBInstanceCapacityFaultSchema) } },
        },
        '487': {
          description: 'StorageQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(StorageQuotaExceededFaultSchema) } },
        },
        '488': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '489': {
          description: 'ProvisionedIopsNotAvailableInAZFault',
          content: { 'text/xml': { schema: resolver(ProvisionedIopsNotAvailableInAZFaultSchema) } },
        },
        '490': {
          description: 'OptionGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(OptionGroupNotFoundFaultSchema) } },
        },
        '491': {
          description: 'DBUpgradeDependencyFailureFault',
          content: { 'text/xml': { schema: resolver(DBUpgradeDependencyFailureFaultSchema) } },
        },
        '492': {
          description: 'StorageTypeNotSupportedFault',
          content: { 'text/xml': { schema: resolver(StorageTypeNotSupportedFaultSchema) } },
        },
        '493': {
          description: 'AuthorizationNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthorizationNotFoundFaultSchema) } },
        },
        '494': {
          description: 'CertificateNotFoundFault',
          content: { 'text/xml': { schema: resolver(CertificateNotFoundFaultSchema) } },
        },
        '495': {
          description: 'DomainNotFoundFault',
          content: { 'text/xml': { schema: resolver(DomainNotFoundFaultSchema) } },
        },
        '496': {
          description: 'BackupPolicyNotFoundFault',
          content: { 'text/xml': { schema: resolver(BackupPolicyNotFoundFaultSchema) } },
        },
        '497': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
        '498': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '499': {
          description: 'NetworkTypeNotSupported',
          content: { 'text/xml': { schema: resolver(NetworkTypeNotSupportedSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifyDBInstance'), Version: v.literal('2014-10-31') }),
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
