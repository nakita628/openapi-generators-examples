import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetSwbExternalServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.ListTagsForResource',
  postXAmzTargetSWBExternalServiceListTagsForResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
