import { Hono } from 'hono'
import { postDeleteStreamKeyHandler } from '../routes'

export const deleteStreamKeyHandler = new Hono().post(
  '/DeleteStreamKey',
  postDeleteStreamKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
