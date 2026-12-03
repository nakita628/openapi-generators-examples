import { Hono } from 'hono'
import {
  getCardInvitationsHandler,
  postCardInvitationsHandler,
  getCardInvitationsCardInvitationIdHandler,
  patchCardInvitationsCardInvitationIdHandler,
  postCardInvitationsCardInvitationIdCancelHandler,
} from '../routes'

export const cardInvitationsHandler = new Hono()
  .get(
    '/card-invitations',
    getCardInvitationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/card-invitations',
    postCardInvitationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/card-invitations/:card_invitation_id',
    getCardInvitationsCardInvitationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/card-invitations/:card_invitation_id',
    patchCardInvitationsCardInvitationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/card-invitations/:cardInvitationId/cancel',
    postCardInvitationsCardInvitationIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
