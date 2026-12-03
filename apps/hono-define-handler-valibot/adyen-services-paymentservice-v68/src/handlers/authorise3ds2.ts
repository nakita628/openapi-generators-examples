import { Hono } from 'hono'
import { postAuthorise3ds2Handler } from '../routes'

export const authorise3ds2Handler = new Hono().post(
  '/authorise3ds2',
  postAuthorise3ds2Handler(async (c, { json }) => { throw new Error('Not implemented') }),
)
