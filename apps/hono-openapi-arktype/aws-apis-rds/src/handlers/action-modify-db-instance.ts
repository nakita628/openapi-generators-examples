import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        DBInstanceIdentifier: 'string',
        'AllocatedStorage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'DBInstanceClass?': 'string',
        'DBSubnetGroupName?': 'string',
        'DBSecurityGroups?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'MasterUserPassword?': 'string',
        'DBParameterGroupName?': 'string',
        'BackupRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'PreferredBackupWindow?': 'string',
        'PreferredMaintenanceWindow?': 'string',
        'MultiAZ?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'EngineVersion?': 'string',
        'AllowMajorVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'AutoMinorVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'LicenseModel?': 'string',
        'Iops?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'OptionGroupName?': 'string',
        'NewDBInstanceIdentifier?': 'string',
        'StorageType?': 'string',
        'TdeCredentialArn?': 'string',
        'TdeCredentialPassword?': 'string',
        'CACertificateIdentifier?': 'string',
        'Domain?': 'string',
        'DomainFqdn?': 'string',
        'DomainOu?': 'string',
        'DomainAuthSecretArn?': 'string',
        'DomainDnsIps?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'CopyTagsToSnapshot?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'MonitoringInterval?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'DBPortNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'PubliclyAccessible?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'MonitoringRoleArn?': 'string',
        'DomainIAMRoleName?': 'string',
        'DisableDomain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'PromotionTier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'EnableIAMDatabaseAuthentication?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'EnablePerformanceInsights?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'PerformanceInsightsKMSKeyId?': 'string',
        'PerformanceInsightsRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'CloudwatchLogsExportConfiguration?': type({
          'EnableLogTypes?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(StringSchema).array(),
            ),
          ).and(type('unknown').describe('The list of log types to enable.')),
          'DisableLogTypes?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(StringSchema).array(),
            ),
          ).and(type('unknown').describe('The list of log types to disable.')),
        }).describe(
          '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the DB engine being used.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS DB instances, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        ),
        'ProcessorFeatures?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ProcessorFeatureSchema).and('unknown')).array(),
        ),
        'UseDefaultProcessorFeatures?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'DeletionProtection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'MaxAllocatedStorage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'CertificateRotationRestart?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ReplicaMode?': "'open-read-only' | 'mounted'",
        'EnableCustomerOwnedIp?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'AwsBackupRecoveryPointArn?': type('string')
          .and(
            /^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\-]+:)?[a-z][a-z0-9\-]{0,255}$/,
          )
          .narrow((data, ctx) => [...data].length >= 43 || ctx.mustBe('at least 43 characters'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters')),
        'AutomationMode?': "'full' | 'all-paused'",
        'ResumeFullAutomationModeMinutes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'NetworkType?': 'string',
        'StorageThroughput?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ManageMasterUserPassword?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'RotateMasterUserPassword?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'MasterUserSecretKmsKeyId?': 'string',
        'Engine?': 'string',
        Action: "'ModifyDBInstance'",
        Version: "'2014-10-31'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
    validator('query', type({ Action: "'ModifyDBInstance'", Version: "'2014-10-31'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
