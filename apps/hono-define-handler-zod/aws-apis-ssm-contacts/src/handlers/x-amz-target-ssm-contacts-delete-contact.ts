import { Hono } from 'hono'
import { postXAmzTargetSSMContactsDeleteContactHandler } from '../routes'

export const xAmzTargetSsmContactsDeleteContactHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.DeleteContact',
  postXAmzTargetSSMContactsDeleteContactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
