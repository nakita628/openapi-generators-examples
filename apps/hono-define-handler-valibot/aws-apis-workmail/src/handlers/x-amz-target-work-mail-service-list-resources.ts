import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListResourcesHandler } from '../routes'

export const xAmzTargetWorkMailServiceListResourcesHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListResources',
  postXAmzTargetWorkMailServiceListResourcesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
