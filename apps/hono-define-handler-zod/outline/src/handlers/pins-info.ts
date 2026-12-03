import { Hono } from 'hono'
import { postPinsInfoHandler } from '../routes'

export const pinsInfoHandler = new Hono().post(
  '/pins.info',
  postPinsInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
