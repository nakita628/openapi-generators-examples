import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSchema } from '../components'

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
        'VpcSecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        'KmsKeyId?': 'string',
        'EnableCloudwatchLogsExports?': type(StringSchema).array(),
        'DeletionProtection?': 'boolean',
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
