import { Hono } from 'hono'
import { postDescribeAlertHandler } from '../routes'

export const describeAlertHandler = new Hono().post(
  '/DescribeAlert',
  postDescribeAlertHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
