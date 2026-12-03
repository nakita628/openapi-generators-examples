import { Hono } from 'hono'
import {
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  getV1beta1ParentConnectionsHandler,
  postV1beta1ParentConnectionsHandler,
  postV1beta1ResourceGetIamPolicyHandler,
  postV1beta1ResourceSetIamPolicyHandler,
  postV1beta1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/connections',
    getV1beta1ParentConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/connections',
    postV1beta1ParentConnectionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:getIamPolicy',
    postV1beta1ResourceGetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:setIamPolicy',
    postV1beta1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    postV1beta1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
