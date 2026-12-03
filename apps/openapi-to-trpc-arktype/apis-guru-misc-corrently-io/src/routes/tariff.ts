import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { Componentsh0Schema, Tariffh0Schema } from '../components'

const t = initTRPC.create()

export const tariffRouter = t.router({
  getTariffComponents: t.procedure
    .input(
      type({
        'zipcode?': 'string',
        'email?': 'string',
        'kwha?': 'number.integer',
        'milliseconds?': 'number.integer',
        'wh?': 'number.integer',
      }),
    )
    .output(Componentsh0Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTariffSlph0: t.procedure
    .input(type({ 'zipcode?': 'string' }))
    .output(type(Tariffh0Schema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
