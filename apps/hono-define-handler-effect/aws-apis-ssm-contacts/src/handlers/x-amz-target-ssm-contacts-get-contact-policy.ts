import { Hono } from 'hono'
import { postXAmzTargetSSMContactsGetContactPolicyHandler } from '../routes'

export const xAmzTargetSsmContactsGetContactPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.GetContactPolicy',
  postXAmzTargetSSMContactsGetContactPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
