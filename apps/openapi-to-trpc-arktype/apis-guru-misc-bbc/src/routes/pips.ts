import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const pipsRouter = t.router({
  getPips: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'page_size?': 'number.integer <= 300',
        'q?': 'string',
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
