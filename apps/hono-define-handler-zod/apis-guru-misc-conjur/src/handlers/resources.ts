import { Hono } from 'hono'
import {
  getResourcesHandler,
  getResourcesAccountHandler,
  getResourcesAccountKindHandler,
  getResourcesAccountKindIdentifierHandler,
} from '../routes'

export const resourcesHandler = new Hono()
  .get(
    '/resources',
    getResourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/:account',
    getResourcesAccountHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/:account/:kind',
    getResourcesAccountKindHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/:account/:kind/:identifier',
    getResourcesAccountKindIdentifierHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
