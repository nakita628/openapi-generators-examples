import { Hono } from 'hono'
import { postXAmzTargetSSMContactsPutContactPolicyHandler } from '../routes'

export const xAmzTargetSsmContactsPutContactPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.PutContactPolicy',
  postXAmzTargetSSMContactsPutContactPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
