import { Hono } from 'hono'
import { postXAmzTargetTrentServiceCreateGrantHandler } from '../routes'

export const xAmzTargetTrentServiceCreateGrantHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.CreateGrant',
  postXAmzTargetTrentServiceCreateGrantHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
