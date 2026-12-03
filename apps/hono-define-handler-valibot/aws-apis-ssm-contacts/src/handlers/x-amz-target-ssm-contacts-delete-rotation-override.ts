import { Hono } from 'hono'
import { postXAmzTargetSSMContactsDeleteRotationOverrideHandler } from '../routes'

export const xAmzTargetSsmContactsDeleteRotationOverrideHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.DeleteRotationOverride',
  postXAmzTargetSSMContactsDeleteRotationOverrideHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
