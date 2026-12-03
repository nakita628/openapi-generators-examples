import { Hono } from 'hono'
import {
  postDiscoveryExistsHandler,
  getDiscoveryIdentifiersHandler,
  postDiscoveryReceivesHandler,
} from '../routes'

export const discoveryHandler = new Hono()
  .post(
    '/discovery/exists',
    postDiscoveryExistsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discovery/identifiers',
    getDiscoveryIdentifiersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/discovery/receives',
    postDiscoveryReceivesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
