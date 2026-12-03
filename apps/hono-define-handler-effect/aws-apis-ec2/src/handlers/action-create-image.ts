import { Hono } from 'hono'
import { getActionCreateImageHandler, postActionCreateImageHandler } from '../routes'

export const actionCreateImageHandler = new Hono()
  .get(
    '/#Action=CreateImage',
    getActionCreateImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateImage',
    postActionCreateImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
