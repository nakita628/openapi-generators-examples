import { Hono } from 'hono'
import {
  getAutomatedDiscoveryConfigurationHandler,
  putAutomatedDiscoveryConfigurationHandler,
} from '../routes'

export const automatedDiscoveryHandler = new Hono()
  .get(
    '/automated-discovery/configuration',
    getAutomatedDiscoveryConfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/automated-discovery/configuration',
    putAutomatedDiscoveryConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
