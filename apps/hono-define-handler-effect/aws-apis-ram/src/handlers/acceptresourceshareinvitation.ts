import { Hono } from 'hono'
import { postAcceptresourceshareinvitationHandler } from '../routes'

export const acceptresourceshareinvitationHandler = new Hono().post(
  '/acceptresourceshareinvitation',
  postAcceptresourceshareinvitationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
