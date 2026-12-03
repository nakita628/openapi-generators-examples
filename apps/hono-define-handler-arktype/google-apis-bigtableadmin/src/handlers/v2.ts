import { Hono } from 'hono'
import {
  getV2NameHandler,
  putV2NameHandler,
  deleteV2NameHandler,
  patchV2NameHandler,
  getV2NameLocationsHandler,
  getV2NameOperationsHandler,
  postV2NameCancelHandler,
  postV2NameCheckConsistencyHandler,
  postV2NameDropRowRangeHandler,
  postV2NameGenerateConsistencyTokenHandler,
  postV2NameModifyColumnFamiliesHandler,
  postV2NameUndeleteHandler,
  getV2ParentAppProfilesHandler,
  postV2ParentAppProfilesHandler,
  getV2ParentBackupsHandler,
  postV2ParentBackupsHandler,
  postV2ParentBackupsCopyHandler,
  getV2ParentClustersHandler,
  postV2ParentClustersHandler,
  getV2ParentHotTabletsHandler,
  getV2ParentInstancesHandler,
  postV2ParentInstancesHandler,
  getV2ParentTablesHandler,
  postV2ParentTablesHandler,
  postV2ParentTablesRestoreHandler,
  postV2ResourceGetIamPolicyHandler,
  postV2ResourceSetIamPolicyHandler,
  postV2ResourceTestIamPermissionsHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/:name',
    getV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/:name',
    putV2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/:name',
    deleteV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/:name',
    patchV2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name/locations',
    getV2NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name/operations',
    getV2NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:cancel',
    postV2NameCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:checkConsistency',
    postV2NameCheckConsistencyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:dropRowRange',
    postV2NameDropRowRangeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:generateConsistencyToken',
    postV2NameGenerateConsistencyTokenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:modifyColumnFamilies',
    postV2NameModifyColumnFamiliesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:undelete',
    postV2NameUndeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/appProfiles',
    getV2ParentAppProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/appProfiles',
    postV2ParentAppProfilesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/backups',
    getV2ParentBackupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/backups',
    postV2ParentBackupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/backups:copy',
    postV2ParentBackupsCopyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/clusters',
    getV2ParentClustersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/clusters',
    postV2ParentClustersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/hotTablets',
    getV2ParentHotTabletsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/instances',
    getV2ParentInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/instances',
    postV2ParentInstancesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/tables',
    getV2ParentTablesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/tables',
    postV2ParentTablesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/tables:restore',
    postV2ParentTablesRestoreHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:resource:getIamPolicy',
    postV2ResourceGetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:resource:setIamPolicy',
    postV2ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:resource:testIamPermissions',
    postV2ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
