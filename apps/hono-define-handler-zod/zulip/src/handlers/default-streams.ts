import { Hono } from 'hono'
import { postDefaultStreamsHandler, deleteDefaultStreamsHandler } from '../routes'

export const defaultStreamsHandler = new Hono()
  .post(
    '/default_streams',
    postDefaultStreamsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/default_streams',
    deleteDefaultStreamsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
