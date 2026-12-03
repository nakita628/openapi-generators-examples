import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountResponseSchema,
  CreateUserRequestSchema,
  CreatenewappkeyRequestSchema,
  CreatenewappkeyResponseSchema,
  GetappkeysfromaccountSchema,
  ListRolesResponseSchema,
  ListUsersResponseSchema,
  StoreItemsSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiLicenseManagerSitePvtLoginsListPaged: t.procedure
    .input(
      type({
        'numItems?': 'number.integer',
        'pageNumber?': 'number.integer',
        'sort?': 'string',
        'sortType?': 'string',
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseManagerSitePvtRolesListPaged: t.procedure
    .input(
      type({
        'numItems?': 'number.integer',
        'pageNumber?': 'number.integer',
        'sort?': 'string',
        'sortType?': 'string',
      }),
    )
    .output(ListRolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLicenseManagerUsers: t.procedure
    .input(CreateUserRequestSchema)
    .output(
      type({
        'email?': type('string').describe('Email of user'),
        'id?': type('string').describe('ID of user'),
        'name?': type('string').describe('Name of user'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseManagerUsersUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(
      type({
        'email?': type('string').describe('Email of user'),
        'id?': type('string').describe('ID of user'),
        'name?': type('string').describe('Name of user'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseManagerUsersUserIdRoles: t.procedure
    .input(type({ userId: 'string' }))
    .output(
      type(
        type({
          'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'ID of role',
          ),
          'name?': type('string').describe('Name of role'),
        }),
      )
        .array()
        .describe('Array of role objects'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLicenseManagerUsersUserIdRoles: t.procedure
    .input(
      type({
        userId: 'string',
        body: type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe('Array containing IDs of the roles'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLicenseManagerUsersUserIdRolesRoleId: t.procedure
    .input(type({ userId: 'string', roleId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVlmAccount: t.procedure.output(AccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiVlmAccountStores: t.procedure
    .output(type(StoreItemsSchema).array().describe('Array of store objects'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVlmAppkeys: t.procedure
    .output(type(GetappkeysfromaccountSchema).array().describe('Array of AppKeys object'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVlmAppkeys: t.procedure
    .input(CreatenewappkeyRequestSchema)
    .output(CreatenewappkeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiVlmAppkeysId: t.procedure
    .input(
      type({
        id: 'string',
        isActive: type('boolean').describe('If the application key should be active or inactive'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
