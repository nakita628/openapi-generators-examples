import { Hono } from 'hono'
import { postXAmzTargetSSMContactsAcceptPageHandler } from '../routes'

export const xAmzTargetSsmContactsAcceptPageHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.AcceptPage',
  postXAmzTargetSSMContactsAcceptPageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
