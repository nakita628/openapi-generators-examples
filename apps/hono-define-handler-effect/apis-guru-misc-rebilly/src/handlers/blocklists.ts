import { Hono } from 'hono'
import {
  getBlocklistsHandler,
  postBlocklistsHandler,
  getBlocklistsIdHandler,
  putBlocklistsIdHandler,
  deleteBlocklistsIdHandler,
} from '../routes'

export const blocklistsHandler = new Hono()
  .get(
    '/blocklists',
    getBlocklistsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/blocklists',
    postBlocklistsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blocklists/:id',
    getBlocklistsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/blocklists/:id',
    putBlocklistsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/blocklists/:id',
    deleteBlocklistsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
