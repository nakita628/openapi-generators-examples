import { Hono } from 'hono'
import { postXAmzTargetSSMContactsCreateRotationHandler } from '../routes'

export const xAmzTargetSsmContactsCreateRotationHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.CreateRotation',
  postXAmzTargetSSMContactsCreateRotationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
