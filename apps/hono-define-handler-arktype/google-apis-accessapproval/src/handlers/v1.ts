import { Hono } from 'hono'
import {
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  postV1NameApproveHandler,
  postV1NameDismissHandler,
  postV1NameInvalidateHandler,
  getV1ParentApprovalRequestsHandler,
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
  .post(
    '/v1/:name:approve',
    postV1NameApproveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:dismiss',
    postV1NameDismissHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:invalidate',
    postV1NameInvalidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/approvalRequests',
    getV1ParentApprovalRequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
