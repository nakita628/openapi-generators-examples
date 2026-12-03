import { Hono } from 'hono'
import {
  getReportsExportsIndexHandler,
  getReportsExportsIdIndexHandler,
  deleteReportsExportsIdIndexHandler,
} from '../routes'

export const reportsHandler = new Hono()
  .get(
    '/reports/exports/',
    getReportsExportsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/exports/:id/',
    getReportsExportsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reports/exports/:id/',
    deleteReportsExportsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
