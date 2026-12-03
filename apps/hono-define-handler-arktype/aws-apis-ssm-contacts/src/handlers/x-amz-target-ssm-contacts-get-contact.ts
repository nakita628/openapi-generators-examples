import { Hono } from 'hono'
import { postXAmzTargetSSMContactsGetContactHandler } from '../routes'

export const xAmzTargetSsmContactsGetContactHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.GetContact',
  postXAmzTargetSSMContactsGetContactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
