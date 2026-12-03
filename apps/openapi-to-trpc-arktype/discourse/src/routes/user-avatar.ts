import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const userAvatarRouter = t.router({
  postUserAvatarUsernameRefreshGravatarJson: t.procedure
    .input(type({ username: 'string' }))
    .output(
      type({
        gravatar_upload_id: 'number.integer | null',
        gravatar_avatar_template: 'string | null',
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
