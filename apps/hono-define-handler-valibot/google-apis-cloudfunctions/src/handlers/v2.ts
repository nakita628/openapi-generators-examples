import { Hono } from 'hono'
import {
  getV2NameHandler,
  deleteV2NameHandler,
  patchV2NameHandler,
  getV2NameLocationsHandler,
  getV2NameOperationsHandler,
  postV2NameAbortFunctionUpgradeHandler,
  postV2NameCommitFunctionUpgradeHandler,
  postV2NameGenerateDownloadUrlHandler,
  postV2NameRedirectFunctionUpgradeTrafficHandler,
  postV2NameRollbackFunctionUpgradeTrafficHandler,
  postV2NameSetupFunctionUpgradeConfigHandler,
  getV2ParentFunctionsHandler,
  postV2ParentFunctionsHandler,
  postV2ParentFunctionsGenerateUploadUrlHandler,
  getV2ParentRuntimesHandler,
  getV2ResourceGetIamPolicyHandler,
  postV2ResourceSetIamPolicyHandler,
  postV2ResourceTestIamPermissionsHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/:name',
    getV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
    '/v2/:name:abortFunctionUpgrade',
    postV2NameAbortFunctionUpgradeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:commitFunctionUpgrade',
    postV2NameCommitFunctionUpgradeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:generateDownloadUrl',
    postV2NameGenerateDownloadUrlHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:redirectFunctionUpgradeTraffic',
    postV2NameRedirectFunctionUpgradeTrafficHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:rollbackFunctionUpgradeTraffic',
    postV2NameRollbackFunctionUpgradeTrafficHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:setupFunctionUpgradeConfig',
    postV2NameSetupFunctionUpgradeConfigHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/functions',
    getV2ParentFunctionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/functions',
    postV2ParentFunctionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/functions:generateUploadUrl',
    postV2ParentFunctionsGenerateUploadUrlHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/runtimes',
    getV2ParentRuntimesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:resource:getIamPolicy',
    getV2ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:resource:setIamPolicy',
    postV2ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:resource:testIamPermissions',
    postV2ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
