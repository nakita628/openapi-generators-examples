import { Hono } from 'hono'
import { postInvitesCreateMultipleJsonHandler } from '../routes'

export const invitesHandler = new Hono().post(
  '/invites/create-multiple.json',
  postInvitesCreateMultipleJsonHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
