import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StatusCallSchema, VerifyNameSchema, VerifyPhoneSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1StatusCall: t.procedure
    .input(type({ query: 'string' }))
    .output(StatusCallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusSku: t.procedure
    .input(type({ query: 'string' }))
    .output(StatusCallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VerifyName: t.procedure
    .input(type({ query: 'string', 'state?': 'string', 'city?': 'string' }))
    .output(VerifyNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VerifyPhone: t.procedure
    .input(type({ query: 'string', 'locking_period?': 'unknown' }))
    .output(VerifyPhoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VerifySku: t.procedure
    .input(type({ query: 'string', 'locking_period?': 'unknown' }))
    .output(VerifyPhoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
