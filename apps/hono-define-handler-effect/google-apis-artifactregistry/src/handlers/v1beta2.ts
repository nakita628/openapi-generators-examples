import { Hono } from 'hono'
import {
  getV1beta2NameHandler,
  deleteV1beta2NameHandler,
  patchV1beta2NameHandler,
  getV1beta2NameLocationsHandler,
  postV1beta2ParentAptArtifactsCreateHandler,
  postV1beta2ParentAptArtifactsImportHandler,
  getV1beta2ParentFilesHandler,
  getV1beta2ParentPackagesHandler,
  getV1beta2ParentRepositoriesHandler,
  postV1beta2ParentRepositoriesHandler,
  getV1beta2ParentTagsHandler,
  postV1beta2ParentTagsHandler,
  getV1beta2ParentVersionsHandler,
  postV1beta2ParentYumArtifactsCreateHandler,
  postV1beta2ParentYumArtifactsImportHandler,
  getV1beta2ResourceGetIamPolicyHandler,
  postV1beta2ResourceSetIamPolicyHandler,
  postV1beta2ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1beta2Handler = new Hono()
  .get(
    '/v1beta2/:name',
    getV1beta2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta2/:name',
    deleteV1beta2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta2/:name',
    patchV1beta2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:name/locations',
    getV1beta2NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:parent/aptArtifacts:create',
    postV1beta2ParentAptArtifactsCreateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:parent/aptArtifacts:import',
    postV1beta2ParentAptArtifactsImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:parent/files',
    getV1beta2ParentFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:parent/packages',
    getV1beta2ParentPackagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:parent/repositories',
    getV1beta2ParentRepositoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:parent/repositories',
    postV1beta2ParentRepositoriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:parent/tags',
    getV1beta2ParentTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:parent/tags',
    postV1beta2ParentTagsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:parent/versions',
    getV1beta2ParentVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:parent/yumArtifacts:create',
    postV1beta2ParentYumArtifactsCreateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:parent/yumArtifacts:import',
    postV1beta2ParentYumArtifactsImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:resource:getIamPolicy',
    getV1beta2ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:resource:setIamPolicy',
    postV1beta2ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:resource:testIamPermissions',
    postV1beta2ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
