import { Hono } from 'hono'
import { postXAmzTargetSSMContactsGetRotationOverrideHandler } from '../routes'

export const xAmzTargetSsmContactsGetRotationOverrideHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.GetRotationOverride',
  postXAmzTargetSSMContactsGetRotationOverrideHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
