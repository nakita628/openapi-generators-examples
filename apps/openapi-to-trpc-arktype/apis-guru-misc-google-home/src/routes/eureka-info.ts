import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { Example1Schema } from '../components'

const t = initTRPC.create()

export const eurekaInfoRouter = t.router({
  getEurekaInfo: t.procedure
    .input(
      type({
        params: 'string',
        options: 'string',
        nonce: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(Example1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
