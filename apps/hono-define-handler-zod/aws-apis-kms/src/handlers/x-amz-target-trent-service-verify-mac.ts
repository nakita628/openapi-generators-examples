import { Hono } from 'hono'
import { postXAmzTargetTrentServiceVerifyMacHandler } from '../routes'

export const xAmzTargetTrentServiceVerifyMacHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.VerifyMac',
  postXAmzTargetTrentServiceVerifyMacHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
