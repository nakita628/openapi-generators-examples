import { Hono } from 'hono'
import { getActionGetAttributesHandler, postActionGetAttributesHandler } from '../routes'

export const actionGetAttributesHandler = new Hono()
  .get(
    '/#Action=GetAttributes',
    getActionGetAttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetAttributes',
    postActionGetAttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
