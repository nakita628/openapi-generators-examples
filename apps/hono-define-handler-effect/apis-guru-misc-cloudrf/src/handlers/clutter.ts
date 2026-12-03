import { Hono } from 'hono'
import { postClutterAddHandler } from '../routes'

export const clutterHandler = new Hono().post(
  '/clutter/add',
  postClutterAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
