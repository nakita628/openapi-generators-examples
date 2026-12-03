import { Hono } from 'hono'
import { postDisablePermitHandler } from '../routes'

export const disablePermitHandler = new Hono().post(
  '/disablePermit',
  postDisablePermitHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
