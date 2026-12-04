import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RetentionCheckSchema } from '../components'

const t = initTRPC.create()

export const retentionRouter = t.router({
  getRetentionUsersChecks: t.procedure.output(type(RetentionCheckSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
