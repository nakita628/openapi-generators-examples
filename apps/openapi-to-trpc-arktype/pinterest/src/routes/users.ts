import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InterestSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersUsernameInterestsFollow: t.procedure
    .input(
      type({
        username: type('string').and(/(?!^\d+$)^.+$/),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(InterestSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
