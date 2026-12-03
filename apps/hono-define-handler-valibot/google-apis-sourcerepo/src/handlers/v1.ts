import { Hono } from 'hono'
import {
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1NameConfigHandler,
  patchV1NameConfigHandler,
  getV1NameReposHandler,
  postV1NameSyncHandler,
  postV1ParentReposHandler,
  getV1ResourceGetIamPolicyHandler,
  postV1ResourceSetIamPolicyHandler,
  postV1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/config',
    getV1NameConfigHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name/config',
    patchV1NameConfigHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/repos',
    getV1NameReposHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:sync',
    postV1NameSyncHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/repos',
    postV1ParentReposHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:resource:getIamPolicy',
    getV1ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:setIamPolicy',
    postV1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:testIamPermissions',
    postV1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
