import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PublicMatchesResponseSchema } from '../components'

const t = initTRPC.create()

export const publicMatchesRouter = t.router({
  getPublicMatches: t.procedure
    .input(
      type({
        'less_than_match_id?': 'number.integer',
        'min_rank?': 'number.integer',
        'max_rank?': 'number.integer',
      }),
    )
    .output(type(PublicMatchesResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
