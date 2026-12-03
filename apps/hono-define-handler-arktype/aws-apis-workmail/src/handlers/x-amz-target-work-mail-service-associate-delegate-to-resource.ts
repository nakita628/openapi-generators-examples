import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceAssociateDelegateToResourceHandler } from '../routes'

export const xAmzTargetWorkMailServiceAssociateDelegateToResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.AssociateDelegateToResource',
  postXAmzTargetWorkMailServiceAssociateDelegateToResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
