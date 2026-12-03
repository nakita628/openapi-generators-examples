import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDisassociateDelegateFromResourceHandler } from '../routes'

export const xAmzTargetWorkMailServiceDisassociateDelegateFromResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource',
  postXAmzTargetWorkMailServiceDisassociateDelegateFromResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
