import { Hono } from 'hono'
import { getAppInstanceUsersAppInstanceArnHandler } from '../routes'

export const appInstanceUsersAppInstanceArnHandler = new Hono().get(
  '/app-instance-users#app-instance-arn',
  getAppInstanceUsersAppInstanceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
