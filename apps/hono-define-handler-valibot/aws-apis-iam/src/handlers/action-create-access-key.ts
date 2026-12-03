import { Hono } from 'hono'
import { getActionCreateAccessKeyHandler, postActionCreateAccessKeyHandler } from '../routes'

export const actionCreateAccessKeyHandler = new Hono()
  .get(
    '/#Action=CreateAccessKey',
    getActionCreateAccessKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateAccessKey',
    postActionCreateAccessKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
