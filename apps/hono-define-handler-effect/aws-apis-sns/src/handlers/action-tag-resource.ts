import { Hono } from 'hono'
import { getActionTagResourceHandler, postActionTagResourceHandler } from '../routes'

export const actionTagResourceHandler = new Hono()
  .get(
    '/#Action=TagResource',
    getActionTagResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TagResource',
    postActionTagResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
