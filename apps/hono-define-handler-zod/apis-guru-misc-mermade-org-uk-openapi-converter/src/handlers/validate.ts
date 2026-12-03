import { Hono } from 'hono'
import { getValidateHandler, postValidateHandler } from '../routes'

export const validateHandler = new Hono()
  .get(
    '/validate',
    getValidateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/validate',
    postValidateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
