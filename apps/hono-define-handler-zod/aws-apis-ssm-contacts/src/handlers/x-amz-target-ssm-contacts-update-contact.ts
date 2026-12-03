import { Hono } from 'hono'
import { postXAmzTargetSSMContactsUpdateContactHandler } from '../routes'

export const xAmzTargetSsmContactsUpdateContactHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.UpdateContact',
  postXAmzTargetSSMContactsUpdateContactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
