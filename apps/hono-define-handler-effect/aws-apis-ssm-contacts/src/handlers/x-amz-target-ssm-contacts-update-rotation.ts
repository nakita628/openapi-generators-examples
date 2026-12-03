import { Hono } from 'hono'
import { postXAmzTargetSSMContactsUpdateRotationHandler } from '../routes'

export const xAmzTargetSsmContactsUpdateRotationHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.UpdateRotation',
  postXAmzTargetSSMContactsUpdateRotationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
