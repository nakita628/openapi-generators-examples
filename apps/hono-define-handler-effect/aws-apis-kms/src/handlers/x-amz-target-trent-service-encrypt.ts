import { Hono } from 'hono'
import { postXAmzTargetTrentServiceEncryptHandler } from '../routes'

export const xAmzTargetTrentServiceEncryptHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.Encrypt',
  postXAmzTargetTrentServiceEncryptHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
