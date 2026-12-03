import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accountsHandler = new Hono()
  .delete(
    '/accounts',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/upsert',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/users/add',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/users/remove',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
