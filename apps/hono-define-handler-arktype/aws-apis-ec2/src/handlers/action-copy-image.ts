import { Hono } from 'hono'
import { getActionCopyImageHandler, postActionCopyImageHandler } from '../routes'

export const actionCopyImageHandler = new Hono()
  .get(
    '/#Action=CopyImage',
    getActionCopyImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CopyImage',
    postActionCopyImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
