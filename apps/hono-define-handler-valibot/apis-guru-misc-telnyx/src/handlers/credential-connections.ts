import { Hono } from 'hono'
import {
  getCredentialConnectionsHandler,
  postCredentialConnectionsHandler,
  getCredentialConnectionsIdHandler,
  deleteCredentialConnectionsIdHandler,
  patchCredentialConnectionsIdHandler,
} from '../routes'

export const credentialConnectionsHandler = new Hono()
  .get(
    '/credential_connections',
    getCredentialConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credential_connections',
    postCredentialConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/credential_connections/:id',
    getCredentialConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/credential_connections/:id',
    deleteCredentialConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/credential_connections/:id',
    patchCredentialConnectionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
