import { Hono } from 'hono'
import { postDescribeRobotApplicationHandler } from '../routes'

export const describeRobotApplicationHandler = new Hono().post(
  '/describeRobotApplication',
  postDescribeRobotApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
