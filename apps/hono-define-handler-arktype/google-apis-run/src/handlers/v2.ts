import { Hono } from 'hono'
import {
  getV2NameHandler,
  deleteV2NameHandler,
  patchV2NameHandler,
  getV2NameOperationsHandler,
  postV2NameCancelHandler,
  postV2NameRunHandler,
  postV2NameWaitHandler,
  getV2ParentExecutionsHandler,
  getV2ParentJobsHandler,
  postV2ParentJobsHandler,
  getV2ParentRevisionsHandler,
  getV2ParentServicesHandler,
  postV2ParentServicesHandler,
  getV2ParentTasksHandler,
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
    '/v2/:name/operations',
    getV2NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:cancel',
    postV2NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:run',
    postV2NameRunHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:wait',
    postV2NameWaitHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/executions',
    getV2ParentExecutionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/jobs',
    getV2ParentJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/jobs',
    postV2ParentJobsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/revisions',
    getV2ParentRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/services',
    getV2ParentServicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/services',
    postV2ParentServicesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/tasks',
    getV2ParentTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
