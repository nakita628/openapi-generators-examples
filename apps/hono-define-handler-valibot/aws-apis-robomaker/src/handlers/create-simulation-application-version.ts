import { Hono } from 'hono'
import { postCreateSimulationApplicationVersionHandler } from '../routes'

export const createSimulationApplicationVersionHandler = new Hono().post(
  '/createSimulationApplicationVersion',
  postCreateSimulationApplicationVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
