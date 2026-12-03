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
        enterprise: Type.Object(
          { id: Type.String({ description: 'The ID of the enterprise.', examples: ['1232234'] }) },
          { description: 'The enterprise to invite the user to.' },
        ),
        actionable_by: Type.Object(
          {
            login: Type.Optional(
              Type.String({
                description: 'The login of the invited user.',
                examples: ['john@example.com'],
              }),
            ),
            id: Type.Unknown(),
          },
          { description: 'The user to invite.' },
        ),
        is_auto_roll_in_enabled: Type.Optional(
          Type.Boolean({
            description:
              "If set to `true`, the user is added to the enterprise\nautomatically after 14 days instead of having to accept the\ninvite. Only unmanaged users can be invited this way.\nAvailability depends on the enterprise's plan.",
            examples: [true],
            default: false,
          }),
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
