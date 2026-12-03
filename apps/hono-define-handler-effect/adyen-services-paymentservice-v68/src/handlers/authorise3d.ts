import { Hono } from 'hono'
import { postAuthorise3dHandler } from '../routes'

export const authorise3dHandler = new Hono().post(
  '/authorise3d',
  postAuthorise3dHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
