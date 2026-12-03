import { Hono } from 'hono'
import { postXAmzTargetSSMContactsGetRotationHandler } from '../routes'

export const xAmzTargetSsmContactsGetRotationHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.GetRotation',
  postXAmzTargetSSMContactsGetRotationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
