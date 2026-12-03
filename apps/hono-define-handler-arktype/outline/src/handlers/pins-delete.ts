import { Hono } from 'hono'
import { postPinsDeleteHandler } from '../routes'

export const pinsDeleteHandler = new Hono().post(
  '/pins.delete',
  postPinsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
