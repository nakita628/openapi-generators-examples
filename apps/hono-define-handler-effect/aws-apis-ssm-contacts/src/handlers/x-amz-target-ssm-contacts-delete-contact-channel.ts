import { Hono } from 'hono'
import { postXAmzTargetSSMContactsDeleteContactChannelHandler } from '../routes'

export const xAmzTargetSsmContactsDeleteContactChannelHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.DeleteContactChannel',
  postXAmzTargetSSMContactsDeleteContactChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
