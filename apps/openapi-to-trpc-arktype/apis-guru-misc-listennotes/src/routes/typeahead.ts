import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TypeaheadResponseSchema } from '../components'

const t = initTRPC.create()

export const typeaheadRouter = t.router({
  getTypeahead: t.procedure
    .input(
      type({
        q: 'string',
        'show_podcasts?': '0 | 1',
        'show_genres?': '0 | 1',
        'safe_mode?': '0 | 1',
      }),
    )
    .output(TypeaheadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
