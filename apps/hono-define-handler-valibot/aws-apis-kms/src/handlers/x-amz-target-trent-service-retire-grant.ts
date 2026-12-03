import { Hono } from 'hono'
import { postXAmzTargetTrentServiceRetireGrantHandler } from '../routes'

export const xAmzTargetTrentServiceRetireGrantHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.RetireGrant',
  postXAmzTargetTrentServiceRetireGrantHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
