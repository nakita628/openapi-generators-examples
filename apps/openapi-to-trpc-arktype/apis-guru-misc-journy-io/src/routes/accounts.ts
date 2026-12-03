import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const accountsRouter = t.router({
  deleteAccounts: t.procedure
    .input(
      type({
        identification: type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
      }).describe('Delete an account'),
    )
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ message: 'string' }).describe('The message specifies what is done')),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsUpsert: t.procedure
    .input(
      type({
        identification: type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
        'properties?': type({ '[string]': 'string | null | boolean | number | string[]' }).describe(
          'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        ),
      }).describe('Update properties and/or members of an account'),
    )
    .output(
      type(
        type(
          type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ).and(type({ message: 'string' }).describe('The message specifies what is done')),
      ).and(
        type({
          'rejected?': type({ '[string]': 'string' }).describe(
            'If validation fails, specifies the property name and error message',
          ),
        }).describe('Specifies if any warnings occurred when validating the properties'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsUsersAdd: t.procedure
    .input(
      type({
        account: type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
        users: type(
          type({
            identification: type({
              'email?': type('string.email').describe('Email address of the user'),
              'userId?': type('string').describe('Unique identifier for the user in your database'),
            })
              .narrow((data) => Object.keys(data).length >= 1)
              .describe('User identification requires a userId, email or both'),
          }),
        ).array(),
      }).describe('The identification for user and account'),
    )
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ message: 'string' }).describe('The message specifies what is done')),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsUsersRemove: t.procedure
    .input(
      type({
        account: type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
        users: type(
          type({
            identification: type({
              'email?': type('string.email').describe('Email address of the user'),
              'userId?': type('string').describe('Unique identifier for the user in your database'),
            })
              .narrow((data) => Object.keys(data).length >= 1)
              .describe('User identification requires a userId, email or both'),
          }),
        ).array(),
      }).describe('The identification for user and account'),
    )
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ message: 'string' }).describe('The message specifies what is done')),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
