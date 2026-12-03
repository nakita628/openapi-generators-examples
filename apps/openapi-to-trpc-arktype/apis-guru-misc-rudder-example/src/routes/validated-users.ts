import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ValidatedUserSchema } from '../components'

const t = initTRPC.create()

export const validatedUsersRouter = t.router({
  postValidatedUsers: t.procedure
    .input(
      type({ validatedUsers: type('string[]').describe('list of user to put in validated list') }),
    )
    .output(
      type({
        action: type("'addUser'").describe('The id of the action'),
        data: ValidatedUserSchema,
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteValidatedUsersUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(
      type({
        action: type("'listUsers'").describe('The id of the action'),
        data: type('string').describe('the user removed from validated list'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
