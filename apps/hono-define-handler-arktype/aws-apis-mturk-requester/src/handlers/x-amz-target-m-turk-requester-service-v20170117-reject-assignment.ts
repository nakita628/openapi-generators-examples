import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117RejectAssignmentHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117RejectAssignmentHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment',
  postXAmzTargetMTurkRequesterServiceV20170117RejectAssignmentHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
