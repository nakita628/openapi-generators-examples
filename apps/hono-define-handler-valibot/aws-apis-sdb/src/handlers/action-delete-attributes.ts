import { Hono } from 'hono'
import { getActionDeleteAttributesHandler, postActionDeleteAttributesHandler } from '../routes'

export const actionDeleteAttributesHandler = new Hono()
  .get(
    '/#Action=DeleteAttributes',
    getActionDeleteAttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteAttributes',
    postActionDeleteAttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
