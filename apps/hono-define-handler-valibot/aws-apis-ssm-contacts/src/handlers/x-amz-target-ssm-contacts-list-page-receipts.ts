import { Hono } from 'hono'
import { postXAmzTargetSSMContactsListPageReceiptsHandler } from '../routes'

export const xAmzTargetSsmContactsListPageReceiptsHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ListPageReceipts',
  postXAmzTargetSSMContactsListPageReceiptsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
