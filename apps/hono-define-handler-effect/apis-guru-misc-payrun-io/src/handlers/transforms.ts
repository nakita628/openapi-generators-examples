import { Hono } from 'hono'
import { getTransformsHandler, postTransformsHandler } from '../routes'

export const transformsHandler = new Hono()
  .get(
    '/Transforms',
    getTransformsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Transforms',
    postTransformsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
