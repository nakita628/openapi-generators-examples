import { Hono } from 'hono'
import { getActionListImportsHandler, postActionListImportsHandler } from '../routes'

export const actionListImportsHandler = new Hono()
  .get(
    '/#Action=ListImports',
    getActionListImportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListImports',
    postActionListImportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
