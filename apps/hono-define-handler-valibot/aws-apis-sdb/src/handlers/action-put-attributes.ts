import { Hono } from 'hono'
import { getActionPutAttributesHandler, postActionPutAttributesHandler } from '../routes'

export const actionPutAttributesHandler = new Hono()
  .get(
    '/#Action=PutAttributes',
    getActionPutAttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutAttributes',
    postActionPutAttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
