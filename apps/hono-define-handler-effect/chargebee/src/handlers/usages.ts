import { Hono } from 'hono'
import { postUsagesPdfHandler, getUsagesHandler } from '../routes'

export const usagesHandler = new Hono()
  .post(
    '/usages/pdf',
    postUsagesPdfHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/usages',
    getUsagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
