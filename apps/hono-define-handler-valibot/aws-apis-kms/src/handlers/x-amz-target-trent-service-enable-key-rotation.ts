import { Hono } from 'hono'
import { postXAmzTargetTrentServiceEnableKeyRotationHandler } from '../routes'

export const xAmzTargetTrentServiceEnableKeyRotationHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.EnableKeyRotation',
  postXAmzTargetTrentServiceEnableKeyRotationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
