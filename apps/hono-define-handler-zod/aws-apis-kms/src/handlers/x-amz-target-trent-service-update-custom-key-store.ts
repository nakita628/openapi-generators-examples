import { Hono } from 'hono'
import { postXAmzTargetTrentServiceUpdateCustomKeyStoreHandler } from '../routes'

export const xAmzTargetTrentServiceUpdateCustomKeyStoreHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.UpdateCustomKeyStore',
  postXAmzTargetTrentServiceUpdateCustomKeyStoreHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
