import { Hono } from 'hono'
import { getValidateQueryHandler, postValidateQueryHandler } from '../routes'

export const validateHandler = new Hono()
  .get(
    '/_validate/query',
    getValidateQueryHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_validate/query',
    postValidateQueryHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
