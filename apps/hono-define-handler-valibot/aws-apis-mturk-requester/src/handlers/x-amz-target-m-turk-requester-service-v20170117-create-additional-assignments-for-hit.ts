import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHitHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT',
    postXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
