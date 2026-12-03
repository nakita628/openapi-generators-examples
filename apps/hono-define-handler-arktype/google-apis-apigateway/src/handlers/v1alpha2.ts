import { Hono } from 'hono'
import {
  getV1alpha2NameHandler,
  deleteV1alpha2NameHandler,
  getV1alpha2NameLocationsHandler,
  getV1alpha2NameOperationsHandler,
  postV1alpha2NameCancelHandler,
  getV1alpha2ResourceGetIamPolicyHandler,
  postV1alpha2ResourceSetIamPolicyHandler,
  postV1alpha2ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1alpha2Handler = new Hono()
  .get(
    '/v1alpha2/:name',
    getV1alpha2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1alpha2/:name',
    deleteV1alpha2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha2/:name/locations',
    getV1alpha2NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha2/:name/operations',
    getV1alpha2NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha2/:name:cancel',
    postV1alpha2NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha2/:resource:getIamPolicy',
    getV1alpha2ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha2/:resource:setIamPolicy',
    postV1alpha2ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha2/:resource:testIamPermissions',
    postV1alpha2ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
