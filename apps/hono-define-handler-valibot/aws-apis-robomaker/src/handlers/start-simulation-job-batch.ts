import { Hono } from 'hono'
import { postStartSimulationJobBatchHandler } from '../routes'

export const startSimulationJobBatchHandler = new Hono().post(
  '/startSimulationJobBatch',
  postStartSimulationJobBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
