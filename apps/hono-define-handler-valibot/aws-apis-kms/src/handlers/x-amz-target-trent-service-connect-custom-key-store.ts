import { Hono } from 'hono'
import { postXAmzTargetTrentServiceConnectCustomKeyStoreHandler } from '../routes'

export const xAmzTargetTrentServiceConnectCustomKeyStoreHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ConnectCustomKeyStore',
  postXAmzTargetTrentServiceConnectCustomKeyStoreHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
