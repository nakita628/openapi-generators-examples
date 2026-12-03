import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHitHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT',
  postXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
