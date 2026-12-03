import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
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
  getMeCollaborations: t.procedure
    .output(
      type(
        type({
          id: type('string.uuid').describe('The UUID of the organization'),
          'vcs-type': type('string').describe('The VCS provider'),
          name: type('string').describe('The name of the organization'),
          avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
          slug: type('string').describe('The slug of the organization'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
