import { Hono } from 'hono'
import { postPinsCreateHandler } from '../routes'

export const pinsCreateHandler = new Hono().post(
  '/pins.create',
  postPinsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
