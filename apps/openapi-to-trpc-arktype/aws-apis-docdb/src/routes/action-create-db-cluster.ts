import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBClusterRouter = t.router({
  getActionCreateDBCluster: t.procedure
    .input(
      type({
        'AvailabilityZones?': type(type(StringSchema).and('unknown')).array(),
        'BackupRetentionPeriod?': 'number.integer',
        DBClusterIdentifier: 'string',
        'DBClusterParameterGroupName?': 'string',
        'VpcSecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'DBSubnetGroupName?': 'string',
        Engine: 'string',
        'EngineVersion?': 'string',
        'Port?': 'number.integer',
        'MasterUsername?': 'string',
        'MasterUserPassword?': 'string',
        'PreferredBackupWindow?': 'string',
        'PreferredMaintenanceWindow?': 'string',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        'StorageEncrypted?': 'boolean',
        'KmsKeyId?': 'string',
        'PreSignedUrl?': 'string',
        'EnableCloudwatchLogsExports?': type(StringSchema).array(),
        'DeletionProtection?': 'boolean',
        'GlobalClusterIdentifier?': type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        Action: "'CreateDBCluster'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBCluster: t.procedure
    .input(type({ Action: "'CreateDBCluster'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
