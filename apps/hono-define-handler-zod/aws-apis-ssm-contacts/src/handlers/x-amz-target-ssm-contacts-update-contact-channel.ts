import { Hono } from 'hono'
import { postXAmzTargetSSMContactsUpdateContactChannelHandler } from '../routes'

export const xAmzTargetSsmContactsUpdateContactChannelHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.UpdateContactChannel',
  postXAmzTargetSSMContactsUpdateContactChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
