import { Hono } from 'hono'
import { postDescribeSimulationJobBatchHandler } from '../routes'

export const describeSimulationJobBatchHandler = new Hono().post(
  '/describeSimulationJobBatch',
  postDescribeSimulationJobBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
