import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType',
    postXAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
