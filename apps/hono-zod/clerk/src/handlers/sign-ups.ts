import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const signUpsHandler = new Hono()
  .get('/sign_ups/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sign_ups/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        external_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
          })
          .exactOptional(),
        custom_action: z
          .boolean()
          .nullable()
          .meta({ description: 'If true, the sign-up will be marked as a custom action.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
