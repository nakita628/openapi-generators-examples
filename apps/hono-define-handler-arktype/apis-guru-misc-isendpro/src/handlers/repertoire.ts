import { Hono } from 'hono'
import { putRepertoireHandler, postRepertoireHandler } from '../routes'

export const repertoireHandler = new Hono()
  .put(
    '/repertoire',
    putRepertoireHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repertoire',
    postRepertoireHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
