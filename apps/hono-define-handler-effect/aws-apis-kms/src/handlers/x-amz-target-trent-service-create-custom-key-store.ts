import { Hono } from 'hono'
import { postXAmzTargetTrentServiceCreateCustomKeyStoreHandler } from '../routes'

export const xAmzTargetTrentServiceCreateCustomKeyStoreHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.CreateCustomKeyStore',
  postXAmzTargetTrentServiceCreateCustomKeyStoreHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
