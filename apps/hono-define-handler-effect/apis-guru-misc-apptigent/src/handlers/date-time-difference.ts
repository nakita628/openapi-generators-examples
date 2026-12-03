import { Hono } from 'hono'
import { postDateTimeDifferenceHandler } from '../routes'

export const dateTimeDifferenceHandler = new Hono().post(
  '/DateTimeDifference',
  postDateTimeDifferenceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
