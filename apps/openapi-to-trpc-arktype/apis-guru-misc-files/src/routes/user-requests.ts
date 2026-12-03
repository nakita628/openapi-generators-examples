import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserRequestEntitySchema } from '../components'

const t = initTRPC.create()

export const userRequestsRouter = t.router({
  getUserRequests: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserRequestEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserRequests: t.procedure.output(UserRequestEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserRequestsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(UserRequestEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserRequestsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
