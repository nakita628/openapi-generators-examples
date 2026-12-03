import { Hono } from 'hono'
import { postCreateSimulationApplicationHandler } from '../routes'

export const createSimulationApplicationHandler = new Hono().post(
  '/createSimulationApplication',
  postCreateSimulationApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
