import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LtiCredentialsCreationSchema,
  LtiCredentialsSchema,
  OrganizationInvitationCreationSchema,
  OrganizationInvitationSchema,
  OrganizationRolesSchema,
  UserCreationSchema,
  UserDetailsAdminSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsInvitations: t.procedure
    .input(
      type({
        'role?': "'user' | 'teacher' | 'admin'",
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'next?': 'string',
        'previous?': 'string',
      }),
    )
    .output(type(OrganizationInvitationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsInvitations: t.procedure
    .input(OrganizationInvitationCreationSchema)
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsInvitationsInvitation: t.procedure
    .input(type({ invitation: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsLtiCredentials: t.procedure
    .output(type(LtiCredentialsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsLtiCredentials: t.procedure
    .input(LtiCredentialsCreationSchema)
    .output(LtiCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsLtiCredentialsCredentials: t.procedure
    .input(type({ credentials: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsUsers: t.procedure
    .input(
      type({
        'sort?': 'string',
        'direction?': "'asc' | 'desc'",
        'next?': 'string',
        'previous?': 'string',
        'role?': type("'user' | 'teacher' | 'admin'").array(),
        'q?': 'string',
        'group?': 'string[]',
        'noActiveLicense?': 'boolean',
        'licenseExpirationDate?': 'string[]',
        'onlyIds?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(UserDetailsAdminSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsUsers: t.procedure
    .input(UserCreationSchema)
    .output(UserDetailsAdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsUsersCount: t.procedure
    .input(
      type({
        'role?': type("'user' | 'teacher' | 'admin'").array(),
        'q?': 'string',
        'group?': 'string[]',
        'noActiveLicense?': 'boolean',
      }),
    )
    .output(type('number.integer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsUsersUser: t.procedure
    .input(
      type({
        user: 'string',
        'email?': type('string.email').describe('Email of the account'),
        'firstname?': type('string')
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe('First name of the user'),
        'lastname?': type('string')
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe('Last name of the user'),
        'organizationRole?': OrganizationRolesSchema,
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Password of the account'),
        'username?': type('string')
          .and(/^[A-Za-z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Username of the account'),
      }),
    )
    .output(UserDetailsAdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsUsersUser: t.procedure
    .input(type({ user: 'string', 'convertToIndividual?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
