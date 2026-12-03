import { Hono } from 'hono'
import { getLibrariesAvailableOptionsHandler } from '../routes'

export const librariesHandler = new Hono().get(
  '/Libraries/AvailableOptions',
  getLibrariesAvailableOptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
