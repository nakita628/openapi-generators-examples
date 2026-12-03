import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VerifySecurityCodeResponseSchema } from '../components'

const t = initTRPC.create()

export const verifySecurityCodeRouter = t.router({
  getVerifySecurityCode: t.procedure
    .input(type({ 'security-code': 'string', 'limit-by?': 'string' }))
    .output(VerifySecurityCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
