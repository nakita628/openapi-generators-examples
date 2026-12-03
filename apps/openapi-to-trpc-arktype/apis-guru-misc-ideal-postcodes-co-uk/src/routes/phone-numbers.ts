import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiKeyParamSchema, PhoneNumberResponseSchema } from '../components'

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  getPhoneNumbers: t.procedure
    .input(type({ api_key: ApiKeyParamSchema, query: 'string' }))
    .output(PhoneNumberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
