import { Hono } from 'hono'
import {
  getClientsHandler,
  postClientsHandler,
  getClientsIdClientHandler,
  putClientsIdClientHandler,
  deleteClientsIdClientHandler,
  postClientsIdClientLogoHandler,
  deleteClientsIdClientLogoHandler,
} from '../routes'

export const clientsHandler = new Hono()
  .get(
    '/clients',
    getClientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clients',
    postClientsHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clients/:id_client',
    getClientsIdClientHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/clients/:id_client',
    putClientsIdClientHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clients/:id_client',
    deleteClientsIdClientHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clients/:id_client/logo',
    postClientsIdClientLogoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clients/:id_client/logo',
    deleteClientsIdClientLogoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
