import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VerifyAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  postAccount1Pushuri: t.procedure.output(type('unknown')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccount2Verify: t.procedure.output(VerifyAccountResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
