import { Hono } from 'hono'
import { postXAmzTargetTrentServicePutKeyPolicyHandler } from '../routes'

export const xAmzTargetTrentServicePutKeyPolicyHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.PutKeyPolicy',
  postXAmzTargetTrentServicePutKeyPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
