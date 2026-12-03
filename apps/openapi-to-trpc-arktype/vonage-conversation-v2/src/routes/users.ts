import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserListSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'page_size?': 'number.integer <= 100',
        'order?': "'asc' | 'desc'",
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        '_embedded?': type({
          'data?': type({
            'users?': type(UserListSchema)
              .array()
              .describe('List of users matching the provided filter'),
          }),
        }),
        '_links?': type({
          'first?': type({ 'href?': 'string' }),
          'next?': type({ 'href?': 'string' }),
          'prev?': type({ 'href?': 'string' }),
          'self?': type({ 'href?': 'string' }),
        }),
        'cursor?': type('string').describe('Current cursor'),
        'page_size?': type('number.integer').describe(
          'The number of results returned on this page',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
