import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchAspectIdFullsearch: t.procedure
    .input(
      type({
        aspectId:
          "'complete' | 'corpreg' | 'bcgaz1' | 'bcgaz2' | 'oic' | 'psl' | 'ecb' | 'hscr' | 'arch_oic'",
        q: 'string',
        s: 'string',
        e: 'number.integer',
        nFrag: 'number.integer',
        lFrag: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
