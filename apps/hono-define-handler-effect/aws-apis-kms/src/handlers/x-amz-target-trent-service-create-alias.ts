import { Hono } from 'hono'
import { postXAmzTargetTrentServiceCreateAliasHandler } from '../routes'

export const xAmzTargetTrentServiceCreateAliasHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.CreateAlias',
  postXAmzTargetTrentServiceCreateAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
