import { Hono } from 'hono'
import { postXAmzTargetSSMContactsListRotationOverridesHandler } from '../routes'

export const xAmzTargetSsmContactsListRotationOverridesHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ListRotationOverrides',
  postXAmzTargetSSMContactsListRotationOverridesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
