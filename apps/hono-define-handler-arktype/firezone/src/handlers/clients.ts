import { Hono } from 'hono'
import {
  getClientsIdHandler,
  putClientsIdHandler,
  deleteClientsIdHandler,
  patchClientsIdHandler,
  putClientsIdVerifyHandler,
  putClientsIdUnverifyHandler,
  getClientsHandler,
} from '../routes'

export const clientsHandler = new Hono()
  .get(
    '/clients/:id',
    getClientsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/clients/:id',
    putClientsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clients/:id',
    deleteClientsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/clients/:id',
    patchClientsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/clients/:id/verify',
    putClientsIdVerifyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/clients/:id/unverify',
    putClientsIdUnverifyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clients',
    getClientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
