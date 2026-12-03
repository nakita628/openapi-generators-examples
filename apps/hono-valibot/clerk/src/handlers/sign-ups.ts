import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const signUpsHandler = new Hono()
  .get('/sign_ups/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sign_ups/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          external_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
            ),
          ),
          custom_action: v.pipe(
            v.nullable(v.boolean()),
            v.description('If true, the sign-up will be marked as a custom action.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
