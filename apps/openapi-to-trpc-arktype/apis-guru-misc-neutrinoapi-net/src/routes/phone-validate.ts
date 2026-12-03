import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PhoneValidateResponseSchema } from '../components'

const t = initTRPC.create()

export const phoneValidateRouter = t.router({
  getPhoneValidate: t.procedure
    .input(type({ number: 'string', 'country-code?': 'string', 'ip?': 'string' }))
    .output(PhoneValidateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
