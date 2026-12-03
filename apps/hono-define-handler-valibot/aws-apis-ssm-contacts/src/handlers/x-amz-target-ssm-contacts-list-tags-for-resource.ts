import { Hono } from 'hono'
import { postXAmzTargetSSMContactsListTagsForResourceHandler } from '../routes'

export const xAmzTargetSsmContactsListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ListTagsForResource',
  postXAmzTargetSSMContactsListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
