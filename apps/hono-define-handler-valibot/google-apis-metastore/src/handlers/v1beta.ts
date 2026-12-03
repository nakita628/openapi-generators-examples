import { Hono } from 'hono'
import {
  getV1betaNameHandler,
  deleteV1betaNameHandler,
  patchV1betaNameHandler,
  getV1betaNameLocationsHandler,
  getV1betaNameOperationsHandler,
  postV1betaNameCancelHandler,
  getV1betaParentBackupsHandler,
  postV1betaParentBackupsHandler,
  getV1betaParentFederationsHandler,
  postV1betaParentFederationsHandler,
  getV1betaParentMetadataImportsHandler,
  postV1betaParentMetadataImportsHandler,
  getV1betaParentServicesHandler,
  postV1betaParentServicesHandler,
  getV1betaResourceGetIamPolicyHandler,
  postV1betaResourceRemoveIamPolicyHandler,
  postV1betaResourceSetIamPolicyHandler,
  postV1betaResourceTestIamPermissionsHandler,
  postV1betaServiceAlterLocationHandler,
  postV1betaServiceExportMetadataHandler,
  postV1betaServiceMoveTableToDatabaseHandler,
  postV1betaServiceQueryMetadataHandler,
  postV1betaServiceRestoreHandler,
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
  .post(
    '/v1beta/:name:cancel',
    postV1betaNameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/backups',
    getV1betaParentBackupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/backups',
    postV1betaParentBackupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/federations',
    getV1betaParentFederationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/federations',
    postV1betaParentFederationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/metadataImports',
    getV1betaParentMetadataImportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/metadataImports',
    postV1betaParentMetadataImportsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/services',
    getV1betaParentServicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/services',
    postV1betaParentServicesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:resource:getIamPolicy',
    getV1betaResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:resource:removeIamPolicy',
    postV1betaResourceRemoveIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:resource:setIamPolicy',
    postV1betaResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:resource:testIamPermissions',
    postV1betaResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:service:alterLocation',
    postV1betaServiceAlterLocationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:service:exportMetadata',
    postV1betaServiceExportMetadataHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:service:moveTableToDatabase',
    postV1betaServiceMoveTableToDatabaseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:service:queryMetadata',
    postV1betaServiceQueryMetadataHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:service:restore',
    postV1betaServiceRestoreHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
