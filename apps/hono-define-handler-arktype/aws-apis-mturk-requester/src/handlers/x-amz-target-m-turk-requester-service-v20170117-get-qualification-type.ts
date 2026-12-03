import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType',
  postXAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
