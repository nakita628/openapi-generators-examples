import { Hono } from 'hono'
import {
  getSamlConnectionsHandler,
  postSamlConnectionsHandler,
  getSamlConnectionsSamlConnectionIdHandler,
  deleteSamlConnectionsSamlConnectionIdHandler,
  patchSamlConnectionsSamlConnectionIdHandler,
} from '../routes'

export const samlConnectionsHandler = new Hono()
  .get(
    '/saml_connections',
    getSamlConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/saml_connections',
    postSamlConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/saml_connections/:saml_connection_id',
    getSamlConnectionsSamlConnectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/saml_connections/:saml_connection_id',
    deleteSamlConnectionsSamlConnectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/saml_connections/:saml_connection_id',
    patchSamlConnectionsSamlConnectionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
