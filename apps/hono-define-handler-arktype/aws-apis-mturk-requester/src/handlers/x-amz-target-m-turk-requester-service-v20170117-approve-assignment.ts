import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment',
  postXAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
