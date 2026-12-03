import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const signUpsHandler = new Hono()
  .get('/sign_ups/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sign_ups/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        external_id: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
            }),
            Type.Null(),
          ]),
        ),
        custom_action: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'If true, the sign-up will be marked as a custom action.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
