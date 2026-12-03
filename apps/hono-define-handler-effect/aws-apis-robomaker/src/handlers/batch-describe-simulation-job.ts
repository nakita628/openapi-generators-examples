import { Hono } from 'hono'
import { postBatchDescribeSimulationJobHandler } from '../routes'

export const batchDescribeSimulationJobHandler = new Hono().post(
  '/batchDescribeSimulationJob',
  postBatchDescribeSimulationJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
