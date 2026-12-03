import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceGetAuthorizationTokenHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceGetAuthorizationTokenHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken',
  postXAmzTargetSpencerFrontendServiceGetAuthorizationTokenHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
