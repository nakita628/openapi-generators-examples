import { Hono } from 'hono'
import {
  getInvitationsHandler,
  getInvitationsIdHandler,
  putInvitationsIdHandler,
  deleteInvitationsIdHandler,
} from '../routes'

export const invitationsHandler = new Hono()
  .get(
    '/invitations',
    getInvitationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invitations/:id',
    getInvitationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/invitations/:id',
    putInvitationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/invitations/:id',
    deleteInvitationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
