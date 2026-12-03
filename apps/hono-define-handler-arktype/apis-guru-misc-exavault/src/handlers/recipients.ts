import { Hono } from 'hono'
import { postRecipientsSharesInvitesShareIdHandler } from '../routes'

export const recipientsHandler = new Hono().post(
  '/recipients/shares/invites/:shareId',
  postRecipientsSharesInvitesShareIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
)
