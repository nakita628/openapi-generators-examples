import { Hono } from 'hono'
import { postDisplayHandler } from '../routes'

export const displayHandler = new Hono().post(
  '/display',
  postDisplayHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
