import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UsersSchema } from '../components'

const t = initTRPC.create()

export const usermanagementRouter = t.router({
  postUsermanagement: t.procedure
    .input(UsersSchema)
    .output(
      type({
        action: type("'addUser'").describe('The id of the action'),
        data: type({
          addedUser: type({
            'password?': type('string').describe(
              'this password will be hashed for you if the `isPreHashed` is set on false',
            ),
            'role?': type('string[]').describe("defined user's permissions"),
            'username?': 'string',
          }),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsermanagementRoles: t.procedure
    .output(
      type({
        action: type("'getRole'").describe('The id of the action'),
        data: type(
          type({
            id: type("'inventory' | 'compliance' | 'administrator' | 'etc'").describe(
              'Name of the role',
            ),
            rights: type("'node_read' | 'userAccount_all'").array().describe("Role's rights"),
          }),
        ).array(),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsermanagementUpdateUsername: t.procedure
    .input(
      type({
        username: 'string',
        'isPreHahed?': type('false | true').describe(
          'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
        ),
        'password?': type('string').describe(
          'this password will be hashed for you if the `isPreHashed` is set on false',
        ),
        'role?': type('string[]').describe("Defined user's permissions"),
      }),
    )
    .output(
      type({
        action: type("'updateUser'").describe('The id of the action'),
        data: type({
          updatedUser: type({
            password: type('string').describe('New password given'),
            role: type('string[]').describe("defined user's permissions"),
            username: type('string').describe('New Username'),
          }),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsermanagementUsers: t.procedure
    .output(
      type({
        action: type("'getUserInfo'").describe('The id of the action'),
        data: type({
          digest: "'BCRYPT' | 'SHA512' | 'SHA256' | 'SHA1' | 'MD5'",
          users: type(UsersSchema).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsermanagementUsersReload: t.procedure
    .output(
      type({
        action: type("'reloadUserConf'").describe('The id of the action'),
        data: type({ reload: type({ status: 'string' }) }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsermanagementUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(
      type({
        action: type("'deleteUser'").describe('The id of the action'),
        data: type({
          deletedUser: type({ username: type('string').describe('Username of the deleted user') }),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
