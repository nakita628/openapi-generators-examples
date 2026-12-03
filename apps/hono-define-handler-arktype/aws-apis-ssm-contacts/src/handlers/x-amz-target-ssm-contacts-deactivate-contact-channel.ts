import { Hono } from 'hono'
import { postXAmzTargetSSMContactsDeactivateContactChannelHandler } from '../routes'

export const xAmzTargetSsmContactsDeactivateContactChannelHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.DeactivateContactChannel',
  postXAmzTargetSSMContactsDeactivateContactChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
