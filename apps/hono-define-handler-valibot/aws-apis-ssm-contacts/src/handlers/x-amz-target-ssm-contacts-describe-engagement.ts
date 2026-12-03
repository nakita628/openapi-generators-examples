import { Hono } from 'hono'
import { postXAmzTargetSSMContactsDescribeEngagementHandler } from '../routes'

export const xAmzTargetSsmContactsDescribeEngagementHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.DescribeEngagement',
  postXAmzTargetSSMContactsDescribeEngagementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
