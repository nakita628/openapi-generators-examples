import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBInstanceToPointInTimeRouter = t.router({
  getActionRestoreDBInstanceToPointInTime: t.procedure
    .input(
      type({
        'SourceDBInstanceIdentifier?': 'string',
        TargetDBInstanceIdentifier: 'string',
        'RestoreTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'UseLatestRestorableTime?': 'boolean',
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
        'CopyTagsToSnapshot?': 'boolean',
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
        'DomainIAMRoleName?': 'string',
        'DomainFqdn?': 'string',
        'DomainOu?': 'string',
        'DomainAuthSecretArn?': 'string',
        'DomainDnsIps?': type(StringSchema).array(),
        'EnableIAMDatabaseAuthentication?': 'boolean',
        'EnableCloudwatchLogsExports?': type(StringSchema).array(),
        'ProcessorFeatures?': type(type(ProcessorFeatureSchema).and('unknown')).array(),
        'UseDefaultProcessorFeatures?': 'boolean',
        'DBParameterGroupName?': 'string',
        'DeletionProtection?': 'boolean',
        'SourceDbiResourceId?': 'string',
        'MaxAllocatedStorage?': 'number.integer',
        'SourceDBInstanceAutomatedBackupsArn?': 'string',
        'EnableCustomerOwnedIp?': 'boolean',
        'CustomIamInstanceProfile?': 'string',
        'BackupTarget?': 'string',
        'NetworkType?': 'string',
        'StorageThroughput?': 'number.integer',
        'AllocatedStorage?': 'number.integer',
        Action: "'RestoreDBInstanceToPointInTime'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBInstanceToPointInTime: t.procedure
    .input(type({ Action: "'RestoreDBInstanceToPointInTime'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
