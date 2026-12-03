import { Hono } from 'hono'
import { getEnvironmentVariablesHandler } from '../routes'

export const environmentVariablesHandler = new Hono().get(
  '/environment-variables',
  getEnvironmentVariablesHandler(async (c) => { throw new Error('Not implemented') }),
)
