import { Hono } from 'hono'
import { postXAmzTargetSSMContactsStopEngagementHandler } from '../routes'

export const xAmzTargetSsmContactsStopEngagementHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.StopEngagement',
  postXAmzTargetSSMContactsStopEngagementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
