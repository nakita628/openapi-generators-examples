import { Hono } from 'hono'
import { postXAmzTargetTrentServiceDeleteAliasHandler } from '../routes'

export const xAmzTargetTrentServiceDeleteAliasHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.DeleteAlias',
  postXAmzTargetTrentServiceDeleteAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
