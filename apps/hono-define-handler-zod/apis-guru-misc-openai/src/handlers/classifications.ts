import { Hono } from 'hono'
import { postClassificationsHandler } from '../routes'

export const classificationsHandler = new Hono().post(
  '/classifications',
  postClassificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
