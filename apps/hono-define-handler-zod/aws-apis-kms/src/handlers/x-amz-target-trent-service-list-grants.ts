import { Hono } from 'hono'
import { postXAmzTargetTrentServiceListGrantsHandler } from '../routes'

export const xAmzTargetTrentServiceListGrantsHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ListGrants',
  postXAmzTargetTrentServiceListGrantsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
