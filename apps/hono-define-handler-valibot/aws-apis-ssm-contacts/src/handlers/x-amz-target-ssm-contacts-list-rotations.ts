import { Hono } from 'hono'
import { postXAmzTargetSSMContactsListRotationsHandler } from '../routes'

export const xAmzTargetSsmContactsListRotationsHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ListRotations',
  postXAmzTargetSSMContactsListRotationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
