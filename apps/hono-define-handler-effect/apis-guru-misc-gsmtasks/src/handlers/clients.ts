import { Hono } from 'hono'
import {
  getClientsIndexHandler,
  postClientsIndexHandler,
  getClientsIdIndexHandler,
  putClientsIdIndexHandler,
  patchClientsIdIndexHandler,
} from '../routes'

export const clientsHandler = new Hono()
  .get(
    '/clients/',
    getClientsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clients/',
    postClientsIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clients/:id/',
    getClientsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/clients/:id/',
    putClientsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/clients/:id/',
    patchClientsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
