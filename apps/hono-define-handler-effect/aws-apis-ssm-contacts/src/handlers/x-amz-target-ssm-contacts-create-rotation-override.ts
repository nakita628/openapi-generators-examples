import { Hono } from 'hono'
import { postXAmzTargetSSMContactsCreateRotationOverrideHandler } from '../routes'

export const xAmzTargetSsmContactsCreateRotationOverrideHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.CreateRotationOverride',
  postXAmzTargetSSMContactsCreateRotationOverrideHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
