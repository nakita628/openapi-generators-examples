import { Hono } from 'hono'
import { postXAmzTargetTrentServiceDeleteCustomKeyStoreHandler } from '../routes'

export const xAmzTargetTrentServiceDeleteCustomKeyStoreHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.DeleteCustomKeyStore',
  postXAmzTargetTrentServiceDeleteCustomKeyStoreHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
