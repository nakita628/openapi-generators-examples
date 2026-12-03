import { Hono } from 'hono'
import { getReferencesHandler, getReferencesEntryIdHandler } from '../routes'

export const referencesHandler = new Hono()
  .get(
    '/references',
    getReferencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/references/:entry_id',
    getReferencesEntryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
