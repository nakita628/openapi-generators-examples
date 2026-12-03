import { Hono } from 'hono'
import {
  getOooEntriesOooEntryGidHandler,
  putOooEntriesOooEntryGidHandler,
  deleteOooEntriesOooEntryGidHandler,
  getOooEntriesHandler,
  postOooEntriesHandler,
} from '../routes'

export const oooEntriesHandler = new Hono()
  .get(
    '/ooo_entries/:ooo_entry_gid',
    getOooEntriesOooEntryGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ooo_entries/:ooo_entry_gid',
    putOooEntriesOooEntryGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ooo_entries/:ooo_entry_gid',
    deleteOooEntriesOooEntryGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ooo_entries',
    getOooEntriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ooo_entries',
    postOooEntriesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
