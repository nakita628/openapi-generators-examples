import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyDBInstanceRouter = t.router({
  getActionModifyDBInstance: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        'DBInstanceClass?': 'string',
        'ApplyImmediately?': 'boolean',
        'PreferredMaintenanceWindow?': 'string',
        'AutoMinorVersionUpgrade?': 'boolean',
        'NewDBInstanceIdentifier?': 'string',
        'CACertificateIdentifier?': 'string',
        'CopyTagsToSnapshot?': 'boolean',
        'PromotionTier?': 'number.integer',
        'EnablePerformanceInsights?': 'boolean',
        'PerformanceInsightsKMSKeyId?': 'string',
        Action: "'ModifyDBInstance'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBInstance: t.procedure
    .input(type({ Action: "'ModifyDBInstance'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
