import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getstateabbreviationRouter = t.router({
  getGetstateabbreviation: t.procedure
    .input(type({ license: 'string', state: 'string' }))
    .output(
      type({
        'Abbreviation?': 'string',
        'Code?': 'string',
        'Credits?': 'string',
        'State?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
