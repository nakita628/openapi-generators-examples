import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCAListTagsHandler } from '../routes'

export const xAmzTargetAcmPrivateCaListTagsHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.ListTags',
  postXAmzTargetACMPrivateCAListTagsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
