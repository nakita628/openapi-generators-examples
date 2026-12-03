import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersHandler = new Hono()
  .delete(
    '/users',
    sValidator(
      'json',
      type({
        identification: type({
          'email?': type('string.email').describe('Email address of the user'),
          'userId?': type('string').describe('Unique identifier for the user in your database'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('User identification requires a userId, email or both'),
      }).describe('Delete a user'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/upsert',
    sValidator(
      'json',
      type({
        identification: type({
          'email?': type('string.email').describe('Email address of the user'),
          'userId?': type('string').describe('Unique identifier for the user in your database'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('User identification requires a userId, email or both'),
        'properties?': type({ '[string]': 'string | null | boolean | number | string[]' }).describe(
          'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        ),
      }).describe('Update properties of a user'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
