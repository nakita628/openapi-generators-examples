import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LivesSchema } from '../components'

const t = initTRPC.create()

export const livesRouter = t.router({
  getLives: t.procedure
    .input(
      type({
        'page?': type('number.integer >= 1').or(
          type({
            'number?': 'number.integer >= 1',
            'size?': 'number.integer >= 1 & number.integer <= 100',
            '+': 'reject',
          }),
        ),
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(LivesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
