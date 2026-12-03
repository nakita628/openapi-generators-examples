import { Hono } from 'hono'
import { postXAmzTargetSSMContactsListRotationShiftsHandler } from '../routes'

export const xAmzTargetSsmContactsListRotationShiftsHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ListRotationShifts',
  postXAmzTargetSSMContactsListRotationShiftsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
