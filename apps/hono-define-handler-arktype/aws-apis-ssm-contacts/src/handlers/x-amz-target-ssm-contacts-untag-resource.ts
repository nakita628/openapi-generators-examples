import { Hono } from 'hono'
import { postXAmzTargetSSMContactsUntagResourceHandler } from '../routes'

export const xAmzTargetSsmContactsUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.UntagResource',
  postXAmzTargetSSMContactsUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
