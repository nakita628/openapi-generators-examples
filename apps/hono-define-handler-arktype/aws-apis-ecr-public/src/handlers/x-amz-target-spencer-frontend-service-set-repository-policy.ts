import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceSetRepositoryPolicyHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceSetRepositoryPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy',
  postXAmzTargetSpencerFrontendServiceSetRepositoryPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
