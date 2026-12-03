import { Hono } from 'hono'
import { postXAmzTargetTrentServiceGetPublicKeyHandler } from '../routes'

export const xAmzTargetTrentServiceGetPublicKeyHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GetPublicKey',
  postXAmzTargetTrentServiceGetPublicKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
