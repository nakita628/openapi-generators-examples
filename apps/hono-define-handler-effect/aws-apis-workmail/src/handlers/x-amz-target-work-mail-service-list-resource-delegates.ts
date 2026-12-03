import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListResourceDelegatesHandler } from '../routes'

export const xAmzTargetWorkMailServiceListResourceDelegatesHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListResourceDelegates',
  postXAmzTargetWorkMailServiceListResourceDelegatesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
