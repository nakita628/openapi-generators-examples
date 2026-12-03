import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const userInvitesHandler = new Hono()
  .get(
    '/user-invites/:userInviteId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userInviteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user-invites/:userInviteId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userInviteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user-invites/:userInviteId/resend',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userInviteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
