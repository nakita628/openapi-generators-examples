import { Hono } from 'hono'
import { postXAmzTargetSSMContactsListPreviewRotationShiftsHandler } from '../routes'

export const xAmzTargetSsmContactsListPreviewRotationShiftsHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ListPreviewRotationShifts',
  postXAmzTargetSSMContactsListPreviewRotationShiftsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
