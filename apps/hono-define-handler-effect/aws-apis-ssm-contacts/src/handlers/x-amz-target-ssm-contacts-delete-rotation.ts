import { Hono } from 'hono'
import { postXAmzTargetSSMContactsDeleteRotationHandler } from '../routes'

export const xAmzTargetSsmContactsDeleteRotationHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.DeleteRotation',
  postXAmzTargetSSMContactsDeleteRotationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
