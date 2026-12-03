import { Hono } from 'hono'
import { postDescribeFleetHandler } from '../routes'

export const describeFleetHandler = new Hono().post(
  '/describeFleet',
  postDescribeFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
