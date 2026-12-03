import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceCreateAliasHandler } from '../routes'

export const xAmzTargetWorkMailServiceCreateAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateAlias',
  postXAmzTargetWorkMailServiceCreateAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
