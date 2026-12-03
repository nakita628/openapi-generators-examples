import { Hono } from 'hono'
import {
  getAppClientsHandler,
  postAppClientsHandler,
  optionsAppClientsHandler,
  deleteAppClientsAppClientIdHandler,
  optionsAppClientsAppClientIdHandler,
  patchAppClientsAppClientIdHandler,
} from '../routes'

export const appClientsHandler = new Hono()
  .get(
    '/appClients',
    getAppClientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appClients',
    postAppClientsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/appClients',
    optionsAppClientsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/appClients/:appClientId',
    deleteAppClientsAppClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/appClients/:appClientId',
    optionsAppClientsAppClientIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/appClients/:appClientId',
    patchAppClientsAppClientIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
