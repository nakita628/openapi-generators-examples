import { Hono } from 'hono'
import { postXAmzTargetSSMContactsCreateContactChannelHandler } from '../routes'

export const xAmzTargetSsmContactsCreateContactChannelHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.CreateContactChannel',
  postXAmzTargetSSMContactsCreateContactChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
