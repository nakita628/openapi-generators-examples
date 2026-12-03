import { Hono } from 'hono'
import { getGetAttributePoolHandler, postGetAttributePoolHandler } from '../routes'

export const getAttributePoolHandler = new Hono()
  .get(
    '/getAttributePool',
    getGetAttributePoolHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getAttributePool',
    postGetAttributePoolHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
