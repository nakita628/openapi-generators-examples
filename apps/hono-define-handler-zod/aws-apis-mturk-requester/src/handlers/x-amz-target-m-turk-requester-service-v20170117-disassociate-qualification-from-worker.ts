import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
    postXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
