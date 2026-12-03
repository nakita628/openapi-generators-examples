import { Hono } from 'hono'
import { postDescribeSimulationApplicationHandler } from '../routes'

export const describeSimulationApplicationHandler = new Hono().post(
  '/describeSimulationApplication',
  postDescribeSimulationApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
