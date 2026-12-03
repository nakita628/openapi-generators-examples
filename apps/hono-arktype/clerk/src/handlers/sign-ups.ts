import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const signUpsHandler = new Hono()
  .get('/sign_ups/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sign_ups/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'external_id?': type('string | null').describe(
          'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
        ),
        'custom_action?': type('boolean | null').describe(
          'If true, the sign-up will be marked as a custom action.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
