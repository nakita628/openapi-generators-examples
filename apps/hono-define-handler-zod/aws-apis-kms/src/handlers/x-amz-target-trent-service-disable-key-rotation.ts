import { Hono } from 'hono'
import { postXAmzTargetTrentServiceDisableKeyRotationHandler } from '../routes'

export const xAmzTargetTrentServiceDisableKeyRotationHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.DisableKeyRotation',
  postXAmzTargetTrentServiceDisableKeyRotationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
