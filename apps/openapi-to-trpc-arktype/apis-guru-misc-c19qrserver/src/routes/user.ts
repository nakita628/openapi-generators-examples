import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateUserResponseSchema, UserRecordSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  postUser: t.procedure
    .input(
      type({
        'admin?': type('boolean').describe(
          'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
        ),
        'email?': type('string').describe(
          'The email address of the user record you want to create',
        ),
        'name?': type('string').describe('The name of the user record you want to create'),
        'read_only?': type('boolean').describe(
          'Not used in this version of the API. For future use.',
        ),
      }),
    )
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(type({ userId: 'number.integer' }))
    .output(UserRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure.input(type({ userId: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
