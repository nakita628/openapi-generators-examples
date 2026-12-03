import { Hono } from 'hono'
import {
  getV1betaNameHandler,
  deleteV1betaNameHandler,
  postV1betaNameDisableHandler,
  postV1betaNameReenableHandler,
  postV1betaNameUndeleteHandler,
  getV1betaParentInstancesHandler,
  postV1betaParentInstancesHandler,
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
  .post(
    '/v1beta/:name:disable',
    postV1betaNameDisableHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:name:reenable',
    postV1betaNameReenableHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:name:undelete',
    postV1betaNameUndeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/instances',
    getV1betaParentInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/instances',
    postV1betaParentInstancesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
