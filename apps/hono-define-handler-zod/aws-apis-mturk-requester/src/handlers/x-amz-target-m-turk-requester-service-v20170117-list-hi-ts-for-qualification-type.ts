import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117ListHiTsForQualificationTypeHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType',
    postXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
