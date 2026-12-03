import { Hono } from 'hono'
import { getActionImportImageHandler, postActionImportImageHandler } from '../routes'

export const actionImportImageHandler = new Hono()
  .get(
    '/#Action=ImportImage',
    getActionImportImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ImportImage',
    postActionImportImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
