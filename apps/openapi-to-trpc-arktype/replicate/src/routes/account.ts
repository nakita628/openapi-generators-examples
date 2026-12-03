import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure
    .output(
      type({
        'avatar_url?': type('string.url').describe('The avatar URL for the account.'),
        'github_url?': type('string.url').describe('The GitHub URL of the account.'),
        'name?': type('string').describe('The name of the account.'),
        type: type("'organization' | 'user'").describe(
          'The account type. Can be a user or an organization.',
        ),
        username: type('string').describe('The username of the account.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
