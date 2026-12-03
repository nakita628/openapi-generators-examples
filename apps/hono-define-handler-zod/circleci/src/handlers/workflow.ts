import { Hono } from 'hono'
import {
  postWorkflowIdApproveApprovalRequestIdHandler,
  postWorkflowIdCancelHandler,
  getWorkflowIdJobHandler,
  postWorkflowIdRerunHandler,
  getWorkflowIdHandler,
} from '../routes'

export const workflowHandler = new Hono()
  .post(
    '/workflow/:id/approve/:approval_request_id',
    postWorkflowIdApproveApprovalRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workflow/:id/cancel',
    postWorkflowIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflow/:id/job',
    getWorkflowIdJobHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workflow/:id/rerun',
    postWorkflowIdRerunHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflow/:id',
    getWorkflowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
