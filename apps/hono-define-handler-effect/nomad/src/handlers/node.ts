import { Hono } from 'hono'
import {
  getNodeNodeIdHandler,
  getNodeNodeIdAllocationsHandler,
  postNodeNodeIdDrainHandler,
  postNodeNodeIdEligibilityHandler,
  postNodeNodeIdPurgeHandler,
} from '../routes'

export const nodeHandler = new Hono()
  .get(
    '/node/:nodeId',
    getNodeNodeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/:nodeId/allocations',
    getNodeNodeIdAllocationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/node/:nodeId/drain',
    postNodeNodeIdDrainHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/node/:nodeId/eligibility',
    postNodeNodeIdEligibilityHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/node/:nodeId/purge',
    postNodeNodeIdPurgeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
