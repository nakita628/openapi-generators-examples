import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DBInstanceNotFoundFaultSchema,
  DBParameterGroupNotFoundFaultSchema,
  StringSchema,
  StorageQuotaExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  DBInstanceAlreadyExistsFaultSchema,
  InsufficientDBInstanceCapacityFaultSchema,
  DBSecurityGroupNotFoundFaultSchema,
  ProvisionedIopsNotAvailableInAZFaultSchema,
  OptionGroupNotFoundFaultSchema,
  StorageTypeNotSupportedFaultSchema,
  AuthorizationNotFoundFaultSchema,
  DomainNotFoundFaultSchema,
  InvalidDBSecurityGroupStateFaultSchema,
  ModifyDBInstanceResultSchema,
  DBUpgradeDependencyFailureFaultSchema,
  CertificateNotFoundFaultSchema,
} from '../components'

export const actionModifyDbInstanceHandler = new Hono()
  .get(
    '/#Action=ModifyDBInstance',
    describeRoute({
      operationId: 'GET_ModifyDBInstance',
      description:
        'Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call <a>DescribeValidDBInstanceModifications</a> before you call <a>ModifyDBInstance</a>.',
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
      },
    }),
    validator(
      'query',
      z.object({
        DBInstanceIdentifier: z.string(),
        AllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        DBSecurityGroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        ApplyImmediately: z.stringbool().exactOptional(),
        MasterUserPassword: z.string().exactOptional(),
        DBParameterGroupName: z.string().exactOptional(),
        BackupRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        MultiAZ: z.stringbool().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        AllowMajorVersionUpgrade: z.stringbool().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        LicenseModel: z.string().exactOptional(),
        Iops: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        NewDBInstanceIdentifier: z.string().exactOptional(),
        StorageType: z.string().exactOptional(),
        TdeCredentialArn: z.string().exactOptional(),
        TdeCredentialPassword: z.string().exactOptional(),
        CACertificateIdentifier: z.string().exactOptional(),
        Domain: z.string().exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        MonitoringInterval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBPortNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        MonitoringRoleArn: z.string().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        PromotionTier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
        EnablePerformanceInsights: z.stringbool().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
        CloudwatchLogsExportConfiguration: z
          .object({
            EnableLogTypes: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(StringSchema),
                ),
                z.any().meta({ description: 'The list of log types to enable.' }),
              )
              .exactOptional(),
            DisableLogTypes: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(StringSchema),
                ),
                z.any().meta({ description: 'The list of log types to disable.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
          })
          .exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        Action: z.literal('ModifyDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyDBInstance',
    describeRoute({
      operationId: 'POST_ModifyDBInstance',
      description:
        'Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call <a>DescribeValidDBInstanceModifications</a> before you call <a>ModifyDBInstance</a>.',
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
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ModifyDBInstance'), Version: z.literal('2014-10-31') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
