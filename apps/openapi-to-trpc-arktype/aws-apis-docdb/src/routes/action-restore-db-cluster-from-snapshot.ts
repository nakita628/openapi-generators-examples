import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSchema } from '../components'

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
        'VpcSecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        'KmsKeyId?': 'string',
        'EnableCloudwatchLogsExports?': type(StringSchema).array(),
        'DeletionProtection?': 'boolean',
        'DBClusterParameterGroupName?': 'string',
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
