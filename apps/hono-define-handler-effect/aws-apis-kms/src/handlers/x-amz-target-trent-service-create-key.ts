import { Hono } from 'hono'
import { postXAmzTargetTrentServiceCreateKeyHandler } from '../routes'

export const xAmzTargetTrentServiceCreateKeyHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.CreateKey',
  postXAmzTargetTrentServiceCreateKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
