import { Hono } from 'hono'
import { postXAmzTargetTrentServiceReEncryptHandler } from '../routes'

export const xAmzTargetTrentServiceReEncryptHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ReEncrypt',
  postXAmzTargetTrentServiceReEncryptHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
