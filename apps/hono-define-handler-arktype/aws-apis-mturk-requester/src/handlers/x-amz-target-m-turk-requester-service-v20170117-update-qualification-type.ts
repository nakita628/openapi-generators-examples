import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType',
    postXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
