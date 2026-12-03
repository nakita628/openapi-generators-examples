import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserId: t.procedure.input(type({ user_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUserId: t.procedure
    .input(
      type({
        user_id: 'string',
        attributes: type({
          active: type('boolean').describe('Whether or not the user is an active user.'),
          date_registered: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the user registered their account, as an iso8601 formatted timestamp.',
          ),
          'family_name?': type('string').describe(
            'The family name of the user, used for bibliographic citations.',
          ),
          full_name: type('string').describe(
            'The full name of the user, used for display on the OSF.',
          ),
          'given_name?': type('string').describe(
            'The given name of the user, used for bibliographic citations.',
          ),
          'locale?': type('string').describe("The user's locale, e.g. 'en_US'."),
          'middle_names?': type('string').describe(
            'The middle names of the user, used for bibliographic citations.',
          ),
          'suffix?': type('string').describe(
            'The suffix of the user, used for bibliographic citations.',
          ),
          'timezone?': type('string').describe("The user's timezone, e.g. 'Etc/UTC'."),
        }).describe('The properties of the user entity.'),
        id: type('string').describe('The unique identifier of the user entity.'),
        links: type({
          'html?': type('string.url').describe("A link to the user's profile page on the OSF."),
          'profile_image?': type('string.url').describe("A link to the user's profile image."),
        }).describe('URLs to alternative representations of the user entity.'),
        relationships: type({
          'institutions?': type('string').describe(
            'A link to the list of institutions the user is affiliated with.',
          ),
          'nodes?': type('string').describe(
            'A link to the list of nodes the user is a contributor to.',
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the user entity.',
        ),
        type: type('string').describe('The type identifier of the user entity (`users`).'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAddons: t.procedure.input(type({ user_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserIdAddonsProvider: t.procedure
    .input(type({ user_id: 'string', provider: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAddonsProviderAccounts: t.procedure
    .input(type({ user_id: 'string', provider: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAddonsProviderAccountsAccountId: t.procedure
    .input(type({ user_id: 'string', provider: 'string', account_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdInstitutions: t.procedure.input(type({ user_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserIdNodes: t.procedure.input(type({ user_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserIdPreprints: t.procedure.input(type({ user_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserIdRegistrations: t.procedure.input(type({ user_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
