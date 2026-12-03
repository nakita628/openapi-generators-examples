import { Hono } from 'hono'
import { postPinsUpdateHandler } from '../routes'

export const pinsUpdateHandler = new Hono().post(
  '/pins.update',
  postPinsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
