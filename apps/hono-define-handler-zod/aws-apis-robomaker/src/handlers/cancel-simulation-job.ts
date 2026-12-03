import { Hono } from 'hono'
import { postCancelSimulationJobHandler } from '../routes'

export const cancelSimulationJobHandler = new Hono().post(
  '/cancelSimulationJob',
  postCancelSimulationJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
