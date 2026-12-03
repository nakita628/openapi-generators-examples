import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DoubleOptionalSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBClusterRouter = t.router({
  getActionCreateDBCluster: t.procedure
    .input(
      type({
        'AvailabilityZones?': type(type(StringSchema).and('unknown')).array(),
        'BackupRetentionPeriod?': 'number.integer',
        'CharacterSetName?': 'string',
        'CopyTagsToSnapshot?': 'boolean',
        'DatabaseName?': 'string',
        DBClusterIdentifier: 'string',
        'DBClusterParameterGroupName?': 'string',
        'VpcSecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'DBSubnetGroupName?': 'string',
        Engine: 'string',
        'EngineVersion?': 'string',
        'Port?': 'number.integer',
        'MasterUsername?': 'string',
        'MasterUserPassword?': 'string',
        'OptionGroupName?': 'string',
        'PreferredBackupWindow?': 'string',
        'PreferredMaintenanceWindow?': 'string',
        'ReplicationSourceIdentifier?': 'string',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        'StorageEncrypted?': 'boolean',
        'KmsKeyId?': 'string',
        'PreSignedUrl?': 'string',
        'EnableIAMDatabaseAuthentication?': 'boolean',
        'EnableCloudwatchLogsExports?': type(StringSchema).array(),
        'DeletionProtection?': 'boolean',
        'ServerlessV2ScalingConfiguration?': type({
          'MinCapacity?': type(DoubleOptionalSchema).and(
            type('unknown').describe(
              'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
            ),
          ),
          'MaxCapacity?': type(DoubleOptionalSchema).and(
            type('unknown').describe(
              'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
            ),
          ),
        }).describe(
          '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
        ),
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
