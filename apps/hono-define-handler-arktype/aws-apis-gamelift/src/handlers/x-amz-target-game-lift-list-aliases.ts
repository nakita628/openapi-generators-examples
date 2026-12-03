import { Hono } from 'hono'
import { postXAmzTargetGameLiftListAliasesHandler } from '../routes'

export const xAmzTargetGameLiftListAliasesHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ListAliases',
  postXAmzTargetGameLiftListAliasesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
