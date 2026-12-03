import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserSchemaSchema } from '../components'

const t = initTRPC.create()

export const inviteRouter = t.router({
  postInvite: t.procedure
    .input(type({ email: 'string', 'data?': type({}) }))
    .output(UserSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
