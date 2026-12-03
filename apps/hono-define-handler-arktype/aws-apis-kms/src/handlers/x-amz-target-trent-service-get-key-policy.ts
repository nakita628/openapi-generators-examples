import { Hono } from 'hono'
import { postXAmzTargetTrentServiceGetKeyPolicyHandler } from '../routes'

export const xAmzTargetTrentServiceGetKeyPolicyHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GetKeyPolicy',
  postXAmzTargetTrentServiceGetKeyPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
