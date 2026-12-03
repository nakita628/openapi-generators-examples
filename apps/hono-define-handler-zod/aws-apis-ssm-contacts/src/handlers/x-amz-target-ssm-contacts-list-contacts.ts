import { Hono } from 'hono'
import { postXAmzTargetSSMContactsListContactsHandler } from '../routes'

export const xAmzTargetSsmContactsListContactsHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ListContacts',
  postXAmzTargetSSMContactsListContactsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
