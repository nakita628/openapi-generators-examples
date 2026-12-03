import { Hono } from 'hono'
import { postXAmzTargetTrentServiceListAliasesHandler } from '../routes'

export const xAmzTargetTrentServiceListAliasesHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ListAliases',
  postXAmzTargetTrentServiceListAliasesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
