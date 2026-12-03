import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const deviceInvitesHandler = new Hono()
  .get(
    '/device-invites/:deviceInviteId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ deviceInviteId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device-invites/:deviceInviteId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ deviceInviteId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device-invites/:deviceInviteId/resend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ deviceInviteId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device-invites/-/accept',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invite: Schema.String.annotate({
            description:
              'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
            jsonSchemaExamples: ['https://login.tailscale.com/admin/invite/xxxxxx'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
