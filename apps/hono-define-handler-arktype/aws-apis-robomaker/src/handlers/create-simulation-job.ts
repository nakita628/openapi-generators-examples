import { Hono } from 'hono'
import { postCreateSimulationJobHandler } from '../routes'

export const createSimulationJobHandler = new Hono().post(
  '/createSimulationJob',
  postCreateSimulationJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
