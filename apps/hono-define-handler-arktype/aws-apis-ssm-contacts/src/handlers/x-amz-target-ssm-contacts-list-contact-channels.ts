import { Hono } from 'hono'
import { postXAmzTargetSSMContactsListContactChannelsHandler } from '../routes'

export const xAmzTargetSsmContactsListContactChannelsHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ListContactChannels',
  postXAmzTargetSSMContactsListContactChannelsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
