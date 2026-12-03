import { Hono } from 'hono'
import { postRenderHandler, getRenderIdHandler } from '../routes'

export const renderHandler = new Hono()
  .post(
    '/render',
    postRenderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/render/:id',
    getRenderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
