import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  RoleSchema,
  UserCollectionItemSchema,
  UserCollectionSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({ 'limit?': 'number.integer', 'offset?': 'number.integer >= 0', 'order_by?': 'string' }),
    )
    .output(UserCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(UserSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(UserCollectionItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUsername: t.procedure.input(type({ username: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUsername: t.procedure
    .input(type({ username: 'string', 'update_mask?': 'string[]', body: UserSchema }))
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
