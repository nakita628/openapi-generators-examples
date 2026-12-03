import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DoubleOptionalSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBClusterToPointInTimeRouter = t.router({
  getActionRestoreDBClusterToPointInTime: t.procedure
    .input(
      type({
        DBClusterIdentifier: 'string',
        'RestoreType?': 'string',
        SourceDBClusterIdentifier: 'string',
        'RestoreToTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'UseLatestRestorableTime?': 'boolean',
        'Port?': 'number.integer',
        'DBSubnetGroupName?': 'string',
        'OptionGroupName?': 'string',
        'VpcSecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        'KmsKeyId?': 'string',
        'EnableIAMDatabaseAuthentication?': 'boolean',
        'EnableCloudwatchLogsExports?': type(StringSchema).array(),
        'DBClusterParameterGroupName?': 'string',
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
        Action: "'RestoreDBClusterToPointInTime'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBClusterToPointInTime: t.procedure
    .input(type({ Action: "'RestoreDBClusterToPointInTime'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
