import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DbaasMigrationStatusSchema, DbaasServiceNameSchema } from '../components'

const t = initTRPC.create()

export const dbaasMigrationStatusRouter = t.router({
  getDbaasMigrationStatusName: t.procedure
    .input(type({ name: DbaasServiceNameSchema }))
    .output(DbaasMigrationStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
