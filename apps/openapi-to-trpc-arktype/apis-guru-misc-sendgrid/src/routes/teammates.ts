import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const teammatesRouter = t.router({
  getTeammates: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        'result?': type(
          type({
            'address?': type('string').describe("(optional) Teammate's address"),
            'address2?': type('string').describe("(optional) Teammate's address"),
            'city?': type('string').describe("(optional) Teammate's city"),
            'country?': type('string').describe("(optional) Teammate's country"),
            'email?': type('string').describe("Teammate's email"),
            'first_name?': type('string').describe("Teammate's first name"),
            'is_admin?': type('boolean').describe('Set to true if teammate has admin privileges'),
            'last_name?': type('string').describe("Teammate's last name"),
            'phone?': type('string').describe("(optional) Teammate's phone number"),
            'state?': type('string').describe("(optional) Teammate's state"),
            'user_type?': type("'admin' | 'owner' | 'teammate'").describe(
              'Indicate the type of user: owner user, teammate admin user, or normal teammate',
            ),
            'username?': type('string').describe("Teammate's username"),
            'website?': type('string').describe("(optional) Teammate's website"),
            'zip?': type('string').describe("(optional) Teammate's zip"),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeammates: t.procedure
    .input(
      type({
        email: type('string')
          .and(/^.*@.*\..*/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe("New teammate's email"),
        is_admin: type('boolean').describe('Set to true if teammate should be an admin user'),
        scopes: type('string[]').describe(
          'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
        ),
      }),
    )
    .output(
      type({
        'email?': type('string').describe("Teammate's email address"),
        'is_admin?': type('boolean').describe(
          'Set to true if teammate should have admin privileges',
        ),
        'scopes?': type('unknown[]').describe(
          'Initial set of permissions to give to teammate if they accept the invite',
        ),
        'token?': type('string').describe('Token to identify invite'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeammatesPending: t.procedure
    .output(
      type({
        'result?': type(
          type({
            'email?': type('string').describe('Email address teammate invite will be sent to'),
            'expiration_date?': type('number.integer').describe(
              'timestamp indicates when invite will expire. Expiration is 7 days after invite creation',
            ),
            'is_admin?': type('boolean').describe(
              'Set to true to indicate teammate should have the same set of permissions as parent user',
            ),
            'scopes?': type('string[]').describe(
              'List of permissions to give teammate if they accept',
            ),
            'token?': type('string').describe('Invitation token used to identify user'),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeammatesPendingToken: t.procedure.input(type({ token: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTeammatesPendingTokenResend: t.procedure
    .input(type({ token: 'string' }))
    .output(
      type({
        'email?': type('string').describe("Teammate's email address"),
        'is_admin?': type('boolean').describe(
          'Set to true if teammate should have admin privileges',
        ),
        'scopes?': type('string[]').describe(
          'Initial set of permissions to give to teammate if they accept the invite',
        ),
        'token?': type('string').describe('ID to identify invite'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeammatesUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(
      type({
        'address?': type('string').describe("(optional) Teammate's address"),
        'address2?': type('string').describe("(optional) Teammate's address"),
        'city?': type('string').describe("(optional) Teammate's city"),
        'country?': type('string').describe("(optional) Teammate's country"),
        'email?': type('string').describe("Teammate's email"),
        'first_name?': type('string').describe("Teammate's first name"),
        'is_admin?': type('boolean').describe('Set to true if teammate has admin privileges'),
        'last_name?': type('string').describe("Teammate's last name"),
        'phone?': type('string').describe("(optional) Teammate's phone number"),
        'scopes?': type('unknown[]').describe('Scopes associated to teammate'),
        'state?': type('string').describe("(optional) Teammate's state"),
        'user_type?': type("'admin' | 'owner' | 'teammate'").describe(
          'Indicate the type of user: account owner, teammate admin user, or normal teammate',
        ),
        'username?': type('string').describe("Teammate's username"),
        'website?': type('string').describe("(optional) Teammate's website"),
        'zip?': type('string').describe("(optional) Teammate's zip"),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeammatesUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(type({ 'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeammatesUsername: t.procedure
    .input(
      type({
        username: 'string',
        is_admin: type('boolean').describe(
          'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
        ),
        scopes: type('string[]').describe(
          'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
        ),
      }),
    )
    .output(
      type({
        'address?': type('string').describe("(optional) Teammate's address"),
        'address2?': type('string').describe("(optional) Teammate's address"),
        'city?': type('string').describe("(optional) Teammate's city"),
        'country?': type('string').describe("(optional) Teammate's country"),
        'email?': type('string').describe("Teammate's email address"),
        'first_name?': type('string').describe("Teammate's first name"),
        'is_admin?': type('boolean').describe('Set to true if teammate has admin priveleges'),
        'last_name?': type('string').describe("Teammate's last name"),
        'phone?': type('string').describe("(optional) Teammate's phone number"),
        'scopes?': type('string[]').describe('Scopes given to teammate'),
        'state?': type('string').describe("(optional) Teammate's state"),
        'user_type?': type("'admin' | 'owner' | 'teammate'").describe(
          'Indicate the type of user: owner user, teammate admin user, or normal teammate',
        ),
        'username?': type('string').describe("Teammate's username"),
        'website?': type('string').describe("(optional) Teammate's website"),
        'zip?': type('string').describe("(optional) Teammate's zip"),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
