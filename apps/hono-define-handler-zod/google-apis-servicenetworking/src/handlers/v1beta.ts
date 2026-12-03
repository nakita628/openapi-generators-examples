import { Hono } from 'hono'
import {
  getV1betaNameHandler,
  patchV1betaNameConnectionsHandler,
  getV1betaParentConnectionsHandler,
  postV1betaParentConnectionsHandler,
  postV1betaParentAddSubnetworkHandler,
  postV1betaParentSearchRangeHandler,
} from '../routes'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/:name',
    getV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta/:name/connections',
    patchV1betaNameConnectionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/connections',
    getV1betaParentConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/connections',
    postV1betaParentConnectionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent:addSubnetwork',
    postV1betaParentAddSubnetworkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent:searchRange',
    postV1betaParentSearchRangeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
