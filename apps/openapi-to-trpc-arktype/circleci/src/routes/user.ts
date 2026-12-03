import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(
      type({
        avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
        id: type('string.uuid').describe('The unique ID of the user.'),
        login: type('string').describe('The login information for the user on the VCS.'),
        name: type('string').describe('The name of the user.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
