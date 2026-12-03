import { Hono } from 'hono'
import { getSnsHandler, postSnsHandler } from '../routes'

export const snsHandler = new Hono()
  .get(
    '/sns',
    getSnsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sns',
    postSnsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
