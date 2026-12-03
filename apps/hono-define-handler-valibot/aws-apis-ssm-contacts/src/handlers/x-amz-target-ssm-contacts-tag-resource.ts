import { Hono } from 'hono'
import { postXAmzTargetSSMContactsTagResourceHandler } from '../routes'

export const xAmzTargetSsmContactsTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.TagResource',
  postXAmzTargetSSMContactsTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
