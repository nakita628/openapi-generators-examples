import { Hono } from 'hono'
import {
  getBlocklistsHandler,
  postBlocklistsHandler,
  getBlocklistsNameHandler,
  putBlocklistsNameHandler,
  deleteBlocklistsNameHandler,
} from '../routes'

export const blocklistsHandler = new Hono()
  .get(
    '/blocklists',
    getBlocklistsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/blocklists',
    postBlocklistsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blocklists/:name',
    getBlocklistsNameHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/blocklists/:name',
    putBlocklistsNameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/blocklists/:name',
    deleteBlocklistsNameHandler(async (c) => { throw new Error('Not implemented') }),
  )
