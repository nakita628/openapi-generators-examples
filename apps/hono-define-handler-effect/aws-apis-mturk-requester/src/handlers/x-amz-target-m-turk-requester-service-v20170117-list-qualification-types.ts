import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes',
    postXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
