import { Hono } from 'hono'
import { putCreateFromSourceDestHandler, postCreateFromSourceDestHandler } from '../routes'

export const createFromHandler = new Hono()
  .put(
    '/_create_from/:source/:dest',
    putCreateFromSourceDestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_create_from/:source/:dest',
    postCreateFromSourceDestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
