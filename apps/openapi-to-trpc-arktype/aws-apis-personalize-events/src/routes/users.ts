import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsers: t.procedure
    .input(
      type({
        datasetArn: type('string')
          .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
          ),
        users: type(type(UserSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('A list of user data.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
