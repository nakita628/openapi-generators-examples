import { Hono } from 'hono'
import { postXAmzTargetSSMContactsListPagesByContactHandler } from '../routes'

export const xAmzTargetSsmContactsListPagesByContactHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ListPagesByContact',
  postXAmzTargetSSMContactsListPagesByContactHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
