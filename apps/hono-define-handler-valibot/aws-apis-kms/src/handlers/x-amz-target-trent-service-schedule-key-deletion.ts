import { Hono } from 'hono'
import { postXAmzTargetTrentServiceScheduleKeyDeletionHandler } from '../routes'

export const xAmzTargetTrentServiceScheduleKeyDeletionHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ScheduleKeyDeletion',
  postXAmzTargetTrentServiceScheduleKeyDeletionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
