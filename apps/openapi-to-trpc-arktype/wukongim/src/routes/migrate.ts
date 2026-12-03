import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const migrateRouter = t.router({
  getMigrateResult: t.procedure
    .output(
      type({
        'status?': type('string').describe('Migration status'),
        'message?': type('string').describe('Migration message'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
