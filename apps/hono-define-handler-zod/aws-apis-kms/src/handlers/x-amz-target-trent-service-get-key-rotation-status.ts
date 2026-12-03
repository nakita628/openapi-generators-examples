import { Hono } from 'hono'
import { postXAmzTargetTrentServiceGetKeyRotationStatusHandler } from '../routes'

export const xAmzTargetTrentServiceGetKeyRotationStatusHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GetKeyRotationStatus',
  postXAmzTargetTrentServiceGetKeyRotationStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
