import { Hono } from 'hono'
import { postXAmzTargetSSMContactsListPagesByEngagementHandler } from '../routes'

export const xAmzTargetSsmContactsListPagesByEngagementHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ListPagesByEngagement',
  postXAmzTargetSSMContactsListPagesByEngagementHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
