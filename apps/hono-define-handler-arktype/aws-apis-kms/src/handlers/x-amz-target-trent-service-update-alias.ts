import { Hono } from 'hono'
import { postXAmzTargetTrentServiceUpdateAliasHandler } from '../routes'

export const xAmzTargetTrentServiceUpdateAliasHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.UpdateAlias',
  postXAmzTargetTrentServiceUpdateAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
