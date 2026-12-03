import { Hono } from 'hono'
import { postCreateStreamKeyHandler } from '../routes'

export const createStreamKeyHandler = new Hono().post(
  '/CreateStreamKey',
  postCreateStreamKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
