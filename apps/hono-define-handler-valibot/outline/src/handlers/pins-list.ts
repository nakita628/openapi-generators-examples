import { Hono } from 'hono'
import { postPinsListHandler } from '../routes'

export const pinsListHandler = new Hono().post(
  '/pins.list',
  postPinsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
