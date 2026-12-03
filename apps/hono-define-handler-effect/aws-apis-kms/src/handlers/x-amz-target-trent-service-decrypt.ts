import { Hono } from 'hono'
import { postXAmzTargetTrentServiceDecryptHandler } from '../routes'

export const xAmzTargetTrentServiceDecryptHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.Decrypt',
  postXAmzTargetTrentServiceDecryptHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
