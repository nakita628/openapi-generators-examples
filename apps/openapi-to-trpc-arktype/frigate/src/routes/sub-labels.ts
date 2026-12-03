import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const subLabelsRouter = t.router({
  getSubLabels: t.procedure
    .input(type({ 'split_joined?': 'number.integer | null' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
