import { Hono } from 'hono'
import { postXAmzTargetAWSEventsListPartnerEventSourceAccountsHandler } from '../routes'

export const xAmzTargetAwsEventsListPartnerEventSourceAccountsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts',
  postXAmzTargetAWSEventsListPartnerEventSourceAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
