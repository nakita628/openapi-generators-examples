import { Hono } from 'hono'
import { postXAmzTargetTrentServiceEnableKeyHandler } from '../routes'

export const xAmzTargetTrentServiceEnableKeyHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.EnableKey',
  postXAmzTargetTrentServiceEnableKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
