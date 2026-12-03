import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeleteAliasHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeleteAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteAlias',
  postXAmzTargetWorkMailServiceDeleteAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
