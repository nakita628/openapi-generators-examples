import { Hono } from 'hono'
import { postExportsGraphHandler, postExportsResourceHandler } from '../routes'

export const exportsHandler = new Hono()
  .post(
    '/exports/graph',
    postExportsGraphHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/resource',
    postExportsResourceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
