import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooksDefaultSecret: t.procedure
    .output(type({ 'key?': type('string').describe('The signing secret.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
