import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListAliasesHandler } from '../routes'

export const xAmzTargetWorkMailServiceListAliasesHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListAliases',
  postXAmzTargetWorkMailServiceListAliasesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
