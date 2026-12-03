import { Hono } from 'hono'
import { postDeregisterRobotHandler } from '../routes'

export const deregisterRobotHandler = new Hono().post(
  '/deregisterRobot',
  postDeregisterRobotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
