import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IamRoleSchema, OperationSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  putUserId: t.procedure
    .input(type({ id: 'string.uuid', 'role?': IamRoleSchema.describe('IAM Role') }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUser: t.procedure.output(type({ 'users?': type(UserSchema).array() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUser: t.procedure
    .input(
      type({
        email: type('string').describe('User Email'),
        'role?': IamRoleSchema.describe('IAM Role'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
