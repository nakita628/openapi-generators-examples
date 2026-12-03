import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBInstanceFromDBSnapshotRouter = t.router({
  getActionRestoreDBInstanceFromDBSnapshot: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        'DBSnapshotIdentifier?': 'string',
        'DBInstanceClass?': 'string',
        'Port?': 'number.integer',
        'AvailabilityZone?': 'string',
        'DBSubnetGroupName?': 'string',
        'MultiAZ?': 'boolean',
        'PubliclyAccessible?': 'boolean',
        'AutoMinorVersionUpgrade?': 'boolean',
        'LicenseModel?': 'string',
        'DBName?': 'string',
        'Engine?': 'string',
        'Iops?': 'number.integer',
        'OptionGroupName?': 'string',
        'Tags?': type(type(TagSchema).and('unknown'))
          .array()
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        'StorageType?': 'string',
        'TdeCredentialArn?': 'string',
        'TdeCredentialPassword?': 'string',
        'VpcSecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'Domain?': 'string',
        'DomainFqdn?': 'string',
        'DomainOu?': 'string',
        'DomainAuthSecretArn?': 'string',
        'DomainDnsIps?': type(StringSchema).array(),
        'CopyTagsToSnapshot?': 'boolean',
        'DomainIAMRoleName?': 'string',
        'EnableIAMDatabaseAuthentication?': 'boolean',
        'EnableCloudwatchLogsExports?': type(StringSchema).array(),
        'ProcessorFeatures?': type(type(ProcessorFeatureSchema).and('unknown')).array(),
        'UseDefaultProcessorFeatures?': 'boolean',
        'DBParameterGroupName?': 'string',
        'DeletionProtection?': 'boolean',
        'EnableCustomerOwnedIp?': 'boolean',
        'CustomIamInstanceProfile?': 'string',
        'BackupTarget?': 'string',
        'NetworkType?': 'string',
        'StorageThroughput?': 'number.integer',
        'DBClusterSnapshotIdentifier?': 'string',
        'AllocatedStorage?': 'number.integer',
        Action: "'RestoreDBInstanceFromDBSnapshot'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBInstanceFromDBSnapshot: t.procedure
    .input(type({ Action: "'RestoreDBInstanceFromDBSnapshot'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
