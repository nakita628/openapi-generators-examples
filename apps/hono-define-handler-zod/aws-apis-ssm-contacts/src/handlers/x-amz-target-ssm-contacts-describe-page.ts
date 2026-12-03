import { Hono } from 'hono'
import { postXAmzTargetSSMContactsDescribePageHandler } from '../routes'

export const xAmzTargetSsmContactsDescribePageHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.DescribePage',
  postXAmzTargetSSMContactsDescribePageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
