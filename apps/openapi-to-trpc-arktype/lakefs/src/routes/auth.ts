import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuthenticationTokenSchema,
  CredentialsListSchema,
  CredentialsSchema,
  CredentialsWithSecretSchema,
  ExternalLoginInformationSchema,
  ExternalPrincipalListSchema,
  ExternalPrincipalSchema,
  GroupCreationSchema,
  GroupListSchema,
  GroupSchema,
  LoginInformationSchema,
  PolicyListSchema,
  PolicySchema,
  StatementSchema,
  UserCreationSchema,
  UserListSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthLogin: t.procedure
    .input(LoginInformationSchema)
    .output(AuthenticationTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthExternalPrincipalLogin: t.procedure
    .input(ExternalLoginInformationSchema)
    .output(AuthenticationTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsers: t.procedure
    .input(
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthUsers: t.procedure
    .input(UserCreationSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserId: t.procedure.input(type({ userId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthGroups: t.procedure
    .input(
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
      }),
    )
    .output(GroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthGroups: t.procedure
    .input(GroupCreationSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthGroupsGroupId: t.procedure
    .input(type({ groupId: 'string' }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGroupsGroupId: t.procedure.input(type({ groupId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthPolicies: t.procedure
    .input(
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
      }),
    )
    .output(PolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthPolicies: t.procedure
    .input(PolicySchema)
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthPoliciesPolicyId: t.procedure
    .input(type({ policyId: 'string' }))
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthPoliciesPolicyId: t.procedure
    .input(
      type({
        policyId: 'string',
        id: 'string',
        'creation_date?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix Epoch in seconds'),
        statement: type(type(StatementSchema).array()).and(type('unknown[] >= 1')),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthPoliciesPolicyId: t.procedure.input(type({ policyId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthGroupsGroupIdMembers: t.procedure
    .input(
      type({
        groupId: 'string',
        'prefix?': 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthGroupsGroupIdMembersUserId: t.procedure
    .input(type({ groupId: 'string', userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGroupsGroupIdMembersUserId: t.procedure
    .input(type({ groupId: 'string', userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdCredentials: t.procedure
    .input(
      type({
        userId: 'string',
        'prefix?': 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
      }),
    )
    .output(CredentialsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthUsersUserIdCredentials: t.procedure
    .input(type({ userId: 'string' }))
    .output(CredentialsWithSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdCredentialsAccessKeyId: t.procedure
    .input(type({ userId: 'string', accessKeyId: 'string' }))
    .output(CredentialsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserIdCredentialsAccessKeyId: t.procedure
    .input(type({ userId: 'string', accessKeyId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdGroups: t.procedure
    .input(
      type({
        userId: 'string',
        'prefix?': 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
      }),
    )
    .output(GroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdPolicies: t.procedure
    .input(
      type({
        userId: 'string',
        'prefix?': 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
        'effective?': 'boolean',
      }),
    )
    .output(PolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthUsersUserIdPoliciesPolicyId: t.procedure
    .input(type({ userId: 'string', policyId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserIdPoliciesPolicyId: t.procedure
    .input(type({ userId: 'string', policyId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthUsersUserIdExternalPrincipals: t.procedure
    .input(type({ userId: 'string', principalId: 'string', 'settings?': type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserIdExternalPrincipals: t.procedure
    .input(type({ userId: 'string', principalId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdExternalPrincipalsLs: t.procedure
    .input(
      type({
        userId: 'string',
        'prefix?': 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
      }),
    )
    .output(ExternalPrincipalListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthExternalPrincipals: t.procedure
    .input(type({ principalId: 'string' }))
    .output(ExternalPrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthGroupsGroupIdPolicies: t.procedure
    .input(
      type({
        groupId: 'string',
        'prefix?': 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
      }),
    )
    .output(PolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthGroupsGroupIdPoliciesPolicyId: t.procedure
    .input(type({ groupId: 'string', policyId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGroupsGroupIdPoliciesPolicyId: t.procedure
    .input(type({ groupId: 'string', policyId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
