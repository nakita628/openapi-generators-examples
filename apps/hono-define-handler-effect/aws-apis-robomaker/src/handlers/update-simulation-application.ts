import { Hono } from 'hono'
import { postUpdateSimulationApplicationHandler } from '../routes'

export const updateSimulationApplicationHandler = new Hono().post(
  '/updateSimulationApplication',
  postUpdateSimulationApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
