import { Hono } from 'hono'
import { postXAmzTargetTrentServiceListKeysHandler } from '../routes'

export const xAmzTargetTrentServiceListKeysHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ListKeys',
  postXAmzTargetTrentServiceListKeysHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
