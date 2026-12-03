import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  StringSchema,
  DBClusterAlreadyExistsFaultSchema,
  StorageQuotaExceededFaultSchema,
  DBSubnetGroupNotFoundFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidDBSubnetGroupStateFaultSchema,
  InvalidSubnetSchema,
  InvalidDBInstanceStateFaultSchema,
  DBClusterParameterGroupNotFoundFaultSchema,
  ModifyDBClusterResultSchema,
  InvalidDBSecurityGroupStateFaultSchema,
} from '../components'

export const actionModifyDbClusterHandler = new Hono()
  .get(
    '/#Action=ModifyDBCluster',
    describeRoute({
      operationId: 'GET_ModifyDBCluster',
      description:
        'Modify a setting for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyDBClusterResultSchema) } },
        },
        '480': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '482': {
          description: 'StorageQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(StorageQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
        '484': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '485': {
          description: 'InvalidDBSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSubnetGroupStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '487': {
          description: 'DBClusterParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterParameterGroupNotFoundFaultSchema) } },
        },
        '488': {
          description: 'InvalidDBSecurityGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSecurityGroupStateFaultSchema) } },
        },
        '489': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '490': {
          description: 'DBClusterAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBClusterAlreadyExistsFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DBClusterIdentifier: z.string(),
        NewDBClusterIdentifier: z.string().exactOptional(),
        ApplyImmediately: z.stringbool().exactOptional(),
        BackupRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBClusterParameterGroupName: z.string().exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MasterUserPassword: z.string().exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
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
        EngineVersion: z.string().exactOptional(),
        AllowMajorVersionUpgrade: z.stringbool().exactOptional(),
        DBInstanceParameterGroupName: z.string().exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        ServerlessV2ScalingConfiguration: z
          .object({
            MinCapacity: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
                  }),
              )
              .exactOptional(),
            MaxCapacity: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
          })
          .exactOptional(),
        Action: z.literal('ModifyDBCluster'),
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
    '/#Action=ModifyDBCluster',
    describeRoute({
      operationId: 'POST_ModifyDBCluster',
      description:
        'Modify a setting for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyDBClusterResultSchema) } },
        },
        '480': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '482': {
          description: 'StorageQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(StorageQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
        '484': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '485': {
          description: 'InvalidDBSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSubnetGroupStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '487': {
          description: 'DBClusterParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterParameterGroupNotFoundFaultSchema) } },
        },
        '488': {
          description: 'InvalidDBSecurityGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSecurityGroupStateFaultSchema) } },
        },
        '489': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '490': {
          description: 'DBClusterAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBClusterAlreadyExistsFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ModifyDBCluster'), Version: z.literal('2014-10-31') }),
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
