import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType',
    postXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
