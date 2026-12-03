import { Hono } from 'hono'
import { postXAmzTargetSSMContactsGetContactChannelHandler } from '../routes'

export const xAmzTargetSsmContactsGetContactChannelHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.GetContactChannel',
  postXAmzTargetSSMContactsGetContactChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
