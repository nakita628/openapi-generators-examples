import { Hono } from 'hono'
import { postDescribeRobotHandler } from '../routes'

export const describeRobotHandler = new Hono().post(
  '/describeRobot',
  postDescribeRobotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
