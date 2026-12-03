import { Hono } from 'hono'
import {
  postV1AppReleasesUploadHandler,
  postV1GroupBatchJoinHandler,
  postV1GroupBatchLeaveHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1NameOperationsHandler,
  postV1NameCancelHandler,
  postV1NameDistributeHandler,
  postV1NameWaitHandler,
  getV1ParentFeedbackReportsHandler,
  getV1ParentGroupsHandler,
  postV1ParentGroupsHandler,
  getV1ParentReleasesHandler,
  postV1ParentReleasesBatchDeleteHandler,
  getV1ParentTestersHandler,
  postV1ProjectTestersBatchAddHandler,
  postV1ProjectTestersBatchRemoveHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/:app/releases:upload',
    postV1AppReleasesUploadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:group:batchJoin',
    postV1GroupBatchJoinHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:group:batchLeave',
    postV1GroupBatchLeaveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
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
    '/v1/:name/operations',
    getV1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:distribute',
    postV1NameDistributeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:wait',
    postV1NameWaitHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/feedbackReports',
    getV1ParentFeedbackReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/groups',
    getV1ParentGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/groups',
    postV1ParentGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/releases',
    getV1ParentReleasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/releases:batchDelete',
    postV1ParentReleasesBatchDeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/testers',
    getV1ParentTestersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:project/testers:batchAdd',
    postV1ProjectTestersBatchAddHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:project/testers:batchRemove',
    postV1ProjectTestersBatchRemoveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
