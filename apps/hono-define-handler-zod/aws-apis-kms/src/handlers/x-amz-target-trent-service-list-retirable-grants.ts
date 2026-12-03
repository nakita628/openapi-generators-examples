import { Hono } from 'hono'
import { postXAmzTargetTrentServiceListRetirableGrantsHandler } from '../routes'

export const xAmzTargetTrentServiceListRetirableGrantsHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ListRetirableGrants',
  postXAmzTargetTrentServiceListRetirableGrantsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
