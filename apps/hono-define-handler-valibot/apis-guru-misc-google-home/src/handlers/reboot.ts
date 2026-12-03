import { Hono } from 'hono'
import { postRebootHandler } from '../routes'

export const rebootHandler = new Hono().post(
  '/reboot',
  postRebootHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
