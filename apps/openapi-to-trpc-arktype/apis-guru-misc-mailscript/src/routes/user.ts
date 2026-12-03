import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateUserRequestSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUser: t.procedure.input(UpdateUserRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
