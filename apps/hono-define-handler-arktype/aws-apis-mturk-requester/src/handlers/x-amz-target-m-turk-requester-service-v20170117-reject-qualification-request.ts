import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest',
    postXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
