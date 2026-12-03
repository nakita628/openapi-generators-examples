import { Hono } from 'hono'
import { getConvertHandler, postConvertHandler } from '../routes'

export const convertHandler = new Hono()
  .get(
    '/convert',
    getConvertHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/convert',
    postConvertHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
