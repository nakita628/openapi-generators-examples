import { Hono } from 'hono'
import { getConfigurationHandler } from '../routes'

export const configurationHandler = new Hono().get(
  '/configuration',
  getConfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
