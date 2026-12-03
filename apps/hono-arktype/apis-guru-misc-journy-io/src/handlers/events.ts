import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eventsHandler = new Hono()
  .get('/events', (c) => { throw new Error('Not implemented') })
  .post(
    '/events',
    sValidator(
      'json',
      type({
        identification: type({
          'account?': type({
            'accountId?': type('string').describe(
              'Unique identifier for the account in your database',
            ),
            'domain?': type('string').describe(
              'The domain associated with the account (e.g. acme-inc.com)',
            ),
          })
            .narrow((data) => Object.keys(data).length >= 1)
            .describe('Account identification requires an accountId, domain or both'),
          'user?': type({
            'email?': type('string.email').describe('Email address of the user'),
            'userId?': type('string').describe('Unique identifier for the user in your database'),
          })
            .narrow((data) => Object.keys(data).length >= 1)
            .describe('User identification requires a userId, email or both'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Event identification requires a user, account or both'),
        'metadata?': type({ '[string]': 'string | boolean | number' }).describe(
          'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        ),
        name: 'string',
        'triggeredAt?': type('string').describe(
          'If left blank this defaults to the current datetime',
        ),
      }).describe('Event for a user or an account'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
