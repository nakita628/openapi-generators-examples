import { Hono } from 'hono'
import { postXAmzTargetTrentServiceRevokeGrantHandler } from '../routes'

export const xAmzTargetTrentServiceRevokeGrantHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.RevokeGrant',
  postXAmzTargetTrentServiceRevokeGrantHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
