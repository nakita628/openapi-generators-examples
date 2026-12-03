import { Hono } from 'hono'
import { postXAmzTargetSSMContactsCreateContactHandler } from '../routes'

export const xAmzTargetSsmContactsCreateContactHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.CreateContact',
  postXAmzTargetSSMContactsCreateContactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
