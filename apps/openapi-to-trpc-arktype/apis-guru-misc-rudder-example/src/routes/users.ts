import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ValidatedUserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .output(
      type({
        action: type("'listUsers'").describe('The id of the action'),
        data: type(ValidatedUserSchema).array(),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
