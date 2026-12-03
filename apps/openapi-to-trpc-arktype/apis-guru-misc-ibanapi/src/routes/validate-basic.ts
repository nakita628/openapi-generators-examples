import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IBANResultBasicSchema } from '../components'

const t = initTRPC.create()

export const validateBasicRouter = t.router({
  getValidateBasic: t.procedure
    .input(type({ iban: 'string' }))
    .output(IBANResultBasicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
