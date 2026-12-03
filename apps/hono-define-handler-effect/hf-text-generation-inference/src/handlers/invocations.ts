import { Hono } from 'hono'
import { postInvocationsHandler } from '../routes'

export const invocationsHandler = new Hono().post(
  '/invocations',
  postInvocationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
