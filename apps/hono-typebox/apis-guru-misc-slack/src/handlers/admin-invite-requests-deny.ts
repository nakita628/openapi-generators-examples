import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminInviteRequestsDenyHandler = new Hono().post(
  '/admin.inviteRequests.deny',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      invite_request_id: Type.String({ description: 'ID of the request to invite.' }),
      team_id: Type.Optional(
        Type.String({ description: 'ID for the workspace where the invite request was made.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
