import { Hono } from 'hono'
import { postXAmzTargetTrentServiceDisconnectCustomKeyStoreHandler } from '../routes'

export const xAmzTargetTrentServiceDisconnectCustomKeyStoreHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.DisconnectCustomKeyStore',
  postXAmzTargetTrentServiceDisconnectCustomKeyStoreHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
