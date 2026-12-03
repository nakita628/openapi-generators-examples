import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const registerRouter = t.router({
  postRegister: t.procedure
    .input(
      type({
        email: 'string.email',
        password: 'string',
        cgu: 'boolean',
        'firstname?': 'string',
        'lastname?': 'string',
        'metadata?': 'unknown[] | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
