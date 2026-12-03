import { Hono } from 'hono'
import { postDescribeSimulationJobHandler } from '../routes'

export const describeSimulationJobHandler = new Hono().post(
  '/describeSimulationJob',
  postDescribeSimulationJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
