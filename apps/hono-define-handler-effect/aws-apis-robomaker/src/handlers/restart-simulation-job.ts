import { Hono } from 'hono'
import { postRestartSimulationJobHandler } from '../routes'

export const restartSimulationJobHandler = new Hono().post(
  '/restartSimulationJob',
  postRestartSimulationJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
