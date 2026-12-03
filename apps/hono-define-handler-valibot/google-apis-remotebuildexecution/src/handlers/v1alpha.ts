import { Hono } from 'hono'
import {
  getV1alphaNameHandler,
  deleteV1alphaNameHandler,
  patchV1alphaNameHandler,
  postV1alphaNameTestNotifyHandler,
  getV1alphaParentInstancesHandler,
  postV1alphaParentInstancesHandler,
  getV1alphaParentWorkerpoolsHandler,
  postV1alphaParentWorkerpoolsHandler,
} from '../routes'

export const v1alphaHandler = new Hono()
  .get(
    '/v1alpha/:name',
    getV1alphaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1alpha/:name',
    deleteV1alphaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1alpha/:name',
    patchV1alphaNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha/:name:testNotify',
    postV1alphaNameTestNotifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha/:parent/instances',
    getV1alphaParentInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha/:parent/instances',
    postV1alphaParentInstancesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha/:parent/workerpools',
    getV1alphaParentWorkerpoolsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha/:parent/workerpools',
    postV1alphaParentWorkerpoolsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
