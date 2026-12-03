import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HostedNumberSchema } from '../components'

const t = initTRPC.create()

export const messagingHostedNumbersRouter = t.router({
  deleteMessagingHostedNumbersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': HostedNumberSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
