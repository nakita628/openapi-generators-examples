import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker',
    postXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
