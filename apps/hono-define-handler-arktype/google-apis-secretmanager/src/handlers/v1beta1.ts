import { Hono } from 'hono'
import {
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  getV1beta1NameLocationsHandler,
  getV1beta1NameAccessHandler,
  postV1beta1NameDestroyHandler,
  postV1beta1NameDisableHandler,
  postV1beta1NameEnableHandler,
  getV1beta1ParentSecretsHandler,
  postV1beta1ParentSecretsHandler,
  getV1beta1ParentVersionsHandler,
  postV1beta1ParentAddVersionHandler,
  getV1beta1ResourceGetIamPolicyHandler,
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
    '/v1beta1/:name/locations',
    getV1beta1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name:access',
    getV1beta1NameAccessHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:destroy',
    postV1beta1NameDestroyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:disable',
    postV1beta1NameDisableHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:enable',
    postV1beta1NameEnableHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/secrets',
    getV1beta1ParentSecretsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/secrets',
    postV1beta1ParentSecretsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/versions',
    getV1beta1ParentVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent:addVersion',
    postV1beta1ParentAddVersionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    getV1beta1ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:setIamPolicy',
    postV1beta1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    postV1beta1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
