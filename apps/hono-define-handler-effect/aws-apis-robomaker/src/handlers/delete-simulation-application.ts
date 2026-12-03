import { Hono } from 'hono'
import { postDeleteSimulationApplicationHandler } from '../routes'

export const deleteSimulationApplicationHandler = new Hono().post(
  '/deleteSimulationApplication',
  postDeleteSimulationApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
