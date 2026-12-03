import { Hono } from 'hono'
import { getSimulationTypesHandler } from '../routes'

export const simulationTypesHandler = new Hono().get(
  '/simulation-types',
  getSimulationTypesHandler(async (c) => { throw new Error('Not implemented') }),
)
