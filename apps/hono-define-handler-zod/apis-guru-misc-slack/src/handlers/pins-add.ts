import { Hono } from 'hono'
import { postPinsAddHandler } from '../routes'

export const pinsAddHandler = new Hono().post(
  '/pins.add',
  postPinsAddHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
