import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBInstanceReadReplicaRouter = t.router({
  getActionCreateDBInstanceReadReplica: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        'SourceDBInstanceIdentifier?': 'string',
        'DBInstanceClass?': 'string',
        'AvailabilityZone?': 'string',
        'Port?': 'number.integer',
        'MultiAZ?': 'boolean',
        'AutoMinorVersionUpgrade?': 'boolean',
        'Iops?': 'number.integer',
        'OptionGroupName?': 'string',
        'DBParameterGroupName?': 'string',
        'PubliclyAccessible?': 'boolean',
        'Tags?': type(type(TagSchema).and('unknown'))
          .array()
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        'DBSubnetGroupName?': 'string',
        'VpcSecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'StorageType?': 'string',
        'CopyTagsToSnapshot?': 'boolean',
        'MonitoringInterval?': 'number.integer',
        'MonitoringRoleArn?': 'string',
        'KmsKeyId?': 'string',
        'PreSignedUrl?': 'string',
        'EnableIAMDatabaseAuthentication?': 'boolean',
        'EnablePerformanceInsights?': 'boolean',
        'PerformanceInsightsKMSKeyId?': 'string',
        'PerformanceInsightsRetentionPeriod?': 'number.integer',
        'EnableCloudwatchLogsExports?': type(StringSchema).array(),
        'ProcessorFeatures?': type(type(ProcessorFeatureSchema).and('unknown')).array(),
        'UseDefaultProcessorFeatures?': 'boolean',
        'DeletionProtection?': 'boolean',
        'Domain?': 'string',
        'DomainIAMRoleName?': 'string',
        'DomainFqdn?': 'string',
        'DomainOu?': 'string',
        'DomainAuthSecretArn?': 'string',
        'DomainDnsIps?': type(StringSchema).array(),
        'ReplicaMode?': "'open-read-only' | 'mounted'",
        'MaxAllocatedStorage?': 'number.integer',
        'CustomIamInstanceProfile?': 'string',
        'NetworkType?': 'string',
        'StorageThroughput?': 'number.integer',
        'EnableCustomerOwnedIp?': 'boolean',
        'AllocatedStorage?': 'number.integer',
        'SourceDBClusterIdentifier?': 'string',
        'SourceRegion?': 'string',
        Action: "'CreateDBInstanceReadReplica'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBInstanceReadReplica: t.procedure
    .input(type({ Action: "'CreateDBInstanceReadReplica'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
