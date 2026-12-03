import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const invitesHandler = new Hono()
  .post(
    '/invites',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'json',
      type({
        actionable_by: type({
          'login?': type('string').describe('The login of the invited user'),
          id: 'unknown',
        }).describe('The user to invite'),
        enterprise: type({ id: type('string').describe('The ID of the enterprise') }).describe(
          'The enterprise to invite the user to',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invites/:invite_id',
    sValidator('param', type({ invite_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
