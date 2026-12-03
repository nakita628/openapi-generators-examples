import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DoubleOptionalSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBClusterFromSnapshotRouter = t.router({
  getActionRestoreDBClusterFromSnapshot: t.procedure
    .input(
      type({
        'AvailabilityZones?': type(type(StringSchema).and('unknown')).array(),
        DBClusterIdentifier: 'string',
        SnapshotIdentifier: 'string',
        Engine: 'string',
        'EngineVersion?': 'string',
        'Port?': 'number.integer',
        'DBSubnetGroupName?': 'string',
        'DatabaseName?': 'string',
        'OptionGroupName?': 'string',
        'VpcSecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        'KmsKeyId?': 'string',
        'EnableIAMDatabaseAuthentication?': 'boolean',
        'EnableCloudwatchLogsExports?': type(StringSchema).array(),
        'DBClusterParameterGroupName?': 'string',
        'DeletionProtection?': 'boolean',
        'CopyTagsToSnapshot?': 'boolean',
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
        Action: "'RestoreDBClusterFromSnapshot'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBClusterFromSnapshot: t.procedure
    .input(type({ Action: "'RestoreDBClusterFromSnapshot'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
