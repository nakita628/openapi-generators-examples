import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMe: t.procedure
    .input(
      type({
        'civility?': 'string',
        'firstname?': 'string',
        'lastname?': 'string',
        'password?': 'string',
        'email?': 'string.email',
        'image?': 'File',
        'metadata?': 'unknown[] | null',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
