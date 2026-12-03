import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PortainerAPIKeySchema,
  PortainerHelmUserRepositorySchema,
  PortainerTeamMembershipSchema,
  PortainerUserSchema,
  UsersAccessTokenResponseSchema,
  UsersAdminInitPayloadSchema,
  UsersEffectiveAccessEntrySchema,
  UsersHelmUserRepositoryResponseSchema,
  UsersThemePayloadSchema,
  UsersUserCreatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(type({ 'environmentId?': 'number.integer' }))
    .output(type(PortainerUserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(UsersUserCreatePayloadSchema)
    .output(PortainerUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PortainerUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        NewPassword: 'string',
        Password: 'string',
        Role: type('1 | 2').describe(
          'User role (1 for administrator account and 2 for regular account)',
        ),
        'Theme?': UsersThemePayloadSchema,
        UseCache: 'boolean',
        Username: 'string',
      }),
    )
    .output(PortainerUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdEffectiveAccess: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsersEffectiveAccessEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdHelmRepositories: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(UsersHelmUserRepositoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdHelmRepositories: t.procedure
    .input(type({ id: 'number.integer', 'url?': 'string' }))
    .output(PortainerHelmUserRepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdHelmRepositoriesRepositoryID: t.procedure
    .input(type({ id: 'number.integer', repositoryID: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdMemberships: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PortainerTeamMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdPasswd: t.procedure
    .input(
      type({
        id: 'number.integer',
        NewPassword: type('string').describe('New Password'),
        Password: type('string').describe('Current Password'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdTokens: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(PortainerAPIKeySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdTokens: t.procedure
    .input(type({ id: 'number.integer', description: 'string', password: 'string' }))
    .output(UsersAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdTokensKeyID: t.procedure
    .input(type({ id: 'number.integer', keyID: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersAdminCheck: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersAdminInit: t.procedure
    .input(UsersAdminInitPayloadSchema)
    .output(PortainerUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure.output(PortainerUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
