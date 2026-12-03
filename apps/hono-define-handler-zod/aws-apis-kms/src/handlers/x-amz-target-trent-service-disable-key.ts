import { Hono } from 'hono'
import { postXAmzTargetTrentServiceDisableKeyHandler } from '../routes'

export const xAmzTargetTrentServiceDisableKeyHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.DisableKey',
  postXAmzTargetTrentServiceDisableKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
