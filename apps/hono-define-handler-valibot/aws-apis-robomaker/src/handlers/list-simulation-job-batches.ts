import { Hono } from 'hono'
import { postListSimulationJobBatchesHandler } from '../routes'

export const listSimulationJobBatchesHandler = new Hono().post(
  '/listSimulationJobBatches',
  postListSimulationJobBatchesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
