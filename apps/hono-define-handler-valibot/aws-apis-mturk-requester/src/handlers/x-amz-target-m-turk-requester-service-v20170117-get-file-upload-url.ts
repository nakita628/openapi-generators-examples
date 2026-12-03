import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117GetFileUploadUrlHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL',
  postXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
