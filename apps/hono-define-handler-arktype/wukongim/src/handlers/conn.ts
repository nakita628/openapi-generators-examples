import { Hono } from 'hono'
import { postConnRemoveHandler, postConnKickHandler } from '../routes'

export const connHandler = new Hono()
  .post(
    '/conn/remove',
    postConnRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conn/kick',
    postConnKickHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
