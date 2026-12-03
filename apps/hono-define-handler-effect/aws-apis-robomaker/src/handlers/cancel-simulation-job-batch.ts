import { Hono } from 'hono'
import { postCancelSimulationJobBatchHandler } from '../routes'

export const cancelSimulationJobBatchHandler = new Hono().post(
  '/cancelSimulationJobBatch',
  postCancelSimulationJobBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
