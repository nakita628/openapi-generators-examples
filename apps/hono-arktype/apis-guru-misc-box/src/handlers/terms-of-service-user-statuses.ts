import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const termsOfServiceUserStatusesHandler = new Hono()
  .get(
    '/terms_of_service_user_statuses',
    sValidator('query', type({ tos_id: 'string', 'user_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_service_user_statuses',
    sValidator(
      'json',
      type({
        is_accepted: type('boolean').describe('Whether the user has accepted the terms.'),
        tos: type({
          id: type('string').describe('The ID of terms of service'),
          type: type("'terms_of_service'").describe('The type of object.'),
        }).describe('The terms of service to set the status for.'),
        user: type({
          id: type('string').describe('The ID of user'),
          type: type("'user'").describe('The type of object.'),
        }).describe('The user to set the status for.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_service_user_statuses/:terms_of_service_user_status_id',
    sValidator('param', type({ terms_of_service_user_status_id: 'string' })),
    sValidator(
      'json',
      type({ is_accepted: type('boolean').describe('Whether the user has accepted the terms.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
