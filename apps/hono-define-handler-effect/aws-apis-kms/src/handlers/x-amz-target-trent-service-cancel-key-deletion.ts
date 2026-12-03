import { Hono } from 'hono'
import { postXAmzTargetTrentServiceCancelKeyDeletionHandler } from '../routes'

export const xAmzTargetTrentServiceCancelKeyDeletionHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.CancelKeyDeletion',
  postXAmzTargetTrentServiceCancelKeyDeletionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
