import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IBANResultSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidate: t.procedure
    .input(type({ iban: 'string' }))
    .output(IBANResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
