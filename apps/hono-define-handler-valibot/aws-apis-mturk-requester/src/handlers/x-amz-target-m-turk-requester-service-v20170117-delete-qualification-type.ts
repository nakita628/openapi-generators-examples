import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType',
    postXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
