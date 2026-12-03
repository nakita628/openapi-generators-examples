import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserSchemaSchema } from '../components'

const t = initTRPC.create()

export const inviteRouter = t.router({
  getInviteTokenValidate: t.procedure.input(type({ token: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postInviteTokenSignup: t.procedure
    .input(
      type({
        token: 'string',
        'username?': type('string').describe("The user's username. Must be unique if provided."),
        email: type('string').describe("The invited user's email address"),
        name: type('string').describe("The user's name"),
        password: type('string').describe("The user's password"),
      }),
    )
    .output(UserSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
