import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IdResponseSchema,
  UserCreateSchema,
  UserListResponseSchema,
  UserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'page[limit]?': 'number.integer >= 1 & number.integer <= 1000',
        'page[cursor]?': 'string',
        'sort?': 'string',
        'search?': 'string',
        'filter[username]?': 'string',
        'filter[email]?': 'string',
        'filter[user_group]?': 'string',
        'filter[enabled]?': 'boolean',
      }),
    )
    .output(UserListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(UserCreateSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(type({ userId: 'string.uuid' }))
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure.input(type({ userId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUserId: t.procedure
    .input(
      type({
        userId: 'string.uuid',
        'partid?': 'number.integer',
        'email?': 'string',
        'password?': 'string',
        'name?': type('string').describe('Display name (users.full_name)'),
        'enabled?': 'boolean',
        'firstname?': 'string',
        'lastname?': 'string',
        'department?': 'string',
        'user_group?': 'string',
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
