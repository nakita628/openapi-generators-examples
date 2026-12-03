import { Hono } from 'hono'
import { postXAmzTargetSSMContactsActivateContactChannelHandler } from '../routes'

export const xAmzTargetSsmContactsActivateContactChannelHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ActivateContactChannel',
  postXAmzTargetSSMContactsActivateContactChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
