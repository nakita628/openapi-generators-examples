import { Hono } from 'hono'
import { getExportsHandler, deleteExportsHandler } from '../routes'

export const exportsHandler = new Hono()
  .get(
    '/exports',
    getExportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/exports',
    deleteExportsHandler(async (c) => { throw new Error('Not implemented') }),
  )
