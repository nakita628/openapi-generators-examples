import { Hono } from 'hono'
import { getActionListExportsHandler, postActionListExportsHandler } from '../routes'

export const actionListExportsHandler = new Hono()
  .get(
    '/#Action=ListExports',
    getActionListExportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListExports',
    postActionListExportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
