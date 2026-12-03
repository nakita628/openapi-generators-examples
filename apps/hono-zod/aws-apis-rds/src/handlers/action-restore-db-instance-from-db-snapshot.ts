import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema, StringSchema, ProcessorFeatureSchema } from '../components'

export const actionRestoreDbInstanceFromDbSnapshotHandler = new Hono()
  .get(
    '/#Action=RestoreDBInstanceFromDBSnapshot',
    sValidator(
      'query',
      z.object({
        DBInstanceIdentifier: z.string(),
        DBSnapshotIdentifier: z.string().exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        AvailabilityZone: z.string().exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        MultiAZ: z.stringbool().exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        LicenseModel: z.string().exactOptional(),
        DBName: z.string().exactOptional(),
        Engine: z.string().exactOptional(),
        Iops: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        StorageType: z.string().exactOptional(),
        TdeCredentialArn: z.string().exactOptional(),
        TdeCredentialPassword: z.string().exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Domain: z.string().exactOptional(),
        DomainFqdn: z.string().exactOptional(),
        DomainOu: z.string().exactOptional(),
        DomainAuthSecretArn: z.string().exactOptional(),
        DomainDnsIps: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        ProcessorFeatures: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ProcessorFeatureSchema, z.any())),
          )
          .exactOptional(),
        UseDefaultProcessorFeatures: z.stringbool().exactOptional(),
        DBParameterGroupName: z.string().exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        EnableCustomerOwnedIp: z.stringbool().exactOptional(),
        CustomIamInstanceProfile: z.string().exactOptional(),
        BackupTarget: z.string().exactOptional(),
        NetworkType: z.string().exactOptional(),
        StorageThroughput: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBClusterSnapshotIdentifier: z.string().exactOptional(),
        AllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('RestoreDBInstanceFromDBSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
    sValidator(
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
    '/#Action=RestoreDBInstanceFromDBSnapshot',
    sValidator(
      'query',
      z.object({
        Action: z.literal('RestoreDBInstanceFromDBSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
    sValidator(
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
