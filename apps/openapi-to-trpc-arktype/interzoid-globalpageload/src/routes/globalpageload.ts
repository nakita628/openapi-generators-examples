import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const globalpageloadRouter = t.router({
  getGlobalpageload: t.procedure
    .input(type({ license: 'string', origin: 'string', url: 'string' }))
    .output(
      type({
        'Code?': 'string',
        'Contents?': 'string',
        'Credits?': 'string',
        'Origin?': 'string',
        'PageResponseStatus?': 'string',
        'Seconds?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
