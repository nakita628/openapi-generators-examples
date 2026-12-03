import { Hono } from 'hono'
import {
  getV1betaNameHandler,
  deleteV1betaNameHandler,
  patchV1betaNameHandler,
  getV1betaNameLocationsHandler,
  getV1betaNameOperationsHandler,
  getV1betaParentWorkflowsHandler,
  postV1betaParentWorkflowsHandler,
} from '../routes'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/:name',
    getV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta/:name',
    deleteV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta/:name',
    patchV1betaNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:name/locations',
    getV1betaNameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:name/operations',
    getV1betaNameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/workflows',
    getV1betaParentWorkflowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/workflows',
    postV1betaParentWorkflowsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
