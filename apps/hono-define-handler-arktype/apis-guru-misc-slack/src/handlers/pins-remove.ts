import { Hono } from 'hono'
import { postPinsRemoveHandler } from '../routes'

export const pinsRemoveHandler = new Hono().post(
  '/pins.remove',
  postPinsRemoveHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
