import { Hono } from 'hono'
import {
  getInvitesTargetHandler,
  postInvitesTargetHandler,
  deleteInvitesTargetHandler,
} from '../routes'

export const invitesHandler = new Hono()
  .get(
    '/invites/:target',
    getInvitesTargetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invites/:target',
    postInvitesTargetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/invites/:target',
    deleteInvitesTargetHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
