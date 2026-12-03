import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBInstanceRouter = t.router({
  getActionCreateDBInstance: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        DBInstanceClass: 'string',
        Engine: 'string',
        'AvailabilityZone?': 'string',
        'PreferredMaintenanceWindow?': 'string',
        'AutoMinorVersionUpgrade?': 'boolean',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        DBClusterIdentifier: 'string',
        'CopyTagsToSnapshot?': 'boolean',
        'PromotionTier?': 'number.integer',
        'EnablePerformanceInsights?': 'boolean',
        'PerformanceInsightsKMSKeyId?': 'string',
        Action: "'CreateDBInstance'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBInstance: t.procedure
    .input(type({ Action: "'CreateDBInstance'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
