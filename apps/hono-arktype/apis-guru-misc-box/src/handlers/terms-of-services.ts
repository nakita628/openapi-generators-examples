import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const termsOfServicesHandler = new Hono()
  .get(
    '/terms_of_services',
    sValidator('query', type({ 'tos_type?': "'external' | 'managed'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_services',
    sValidator(
      'json',
      type({
        status: type("'enabled' | 'disabled'").describe('Whether this terms of service is active.'),
        text: type('string').describe(
          'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
        ),
        'tos_type?': type("'external' | 'managed'").describe(
          'The type of user to set the terms of\nservice for.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terms_of_services/:terms_of_service_id',
    sValidator('param', type({ terms_of_service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_services/:terms_of_service_id',
    sValidator('param', type({ terms_of_service_id: 'string' })),
    sValidator(
      'json',
      type({
        status: type("'enabled' | 'disabled'").describe('Whether this terms of service is active.'),
        text: type('string').describe(
          'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
