import { Hono } from 'hono'
import { getActionDeleteAccessKeyHandler, postActionDeleteAccessKeyHandler } from '../routes'

export const actionDeleteAccessKeyHandler = new Hono()
  .get(
    '/#Action=DeleteAccessKey',
    getActionDeleteAccessKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteAccessKey',
    postActionDeleteAccessKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
