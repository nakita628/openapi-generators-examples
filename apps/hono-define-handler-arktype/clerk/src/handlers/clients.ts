import { Hono } from 'hono'
import {
  getClientsHandler,
  postClientsVerifyHandler,
  getClientsClientIdHandler,
  postClientsClientIdRevokeHandler,
} from '../routes'

export const clientsHandler = new Hono()
  .get(
    '/clients',
    getClientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clients/verify',
    postClientsVerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clients/:client_id',
    getClientsClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clients/:client_id/revoke',
    postClientsClientIdRevokeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
