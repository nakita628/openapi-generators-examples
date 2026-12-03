import { Hono } from 'hono'
import {
  getClientsClientHandler,
  putClientsClientHandler,
  deleteClientsClientHandler,
  getClientsHandler,
  postClientsHandler,
  getClientsSuggestionsHandler,
} from '../routes'

export const clientsHandler = new Hono()
  .get(
    '/clients/:client',
    getClientsClientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/clients/:client',
    putClientsClientHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clients/:client',
    deleteClientsClientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clients',
    getClientsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clients',
    postClientsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clients/_suggestions',
    getClientsSuggestionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
