import { Hono } from 'hono'
import { getStructuresHandler, getStructuresEntryIdHandler } from '../routes'

export const structuresHandler = new Hono()
  .get(
    '/structures',
    getStructuresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/structures/:entry_id',
    getStructuresEntryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
