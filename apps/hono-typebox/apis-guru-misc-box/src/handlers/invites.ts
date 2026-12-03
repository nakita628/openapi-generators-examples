import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const invitesHandler = new Hono()
  .post(
    '/invites',
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        actionable_by: Type.Object(
          {
            login: Type.Optional(
              Type.String({
                description: 'The login of the invited user',
                examples: ['john@example.com'],
              }),
            ),
            id: Type.Unknown(),
          },
          { description: 'The user to invite' },
        ),
        enterprise: Type.Object(
          { id: Type.String({ description: 'The ID of the enterprise', examples: ['1232234'] }) },
          { description: 'The enterprise to invite the user to' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invites/:invite_id',
    tbValidator('param', Type.Object({ invite_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
