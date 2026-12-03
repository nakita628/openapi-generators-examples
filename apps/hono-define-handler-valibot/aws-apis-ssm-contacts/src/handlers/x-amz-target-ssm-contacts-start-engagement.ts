import { Hono } from 'hono'
import { postXAmzTargetSSMContactsStartEngagementHandler } from '../routes'

export const xAmzTargetSsmContactsStartEngagementHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.StartEngagement',
  postXAmzTargetSSMContactsStartEngagementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
