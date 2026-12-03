import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceGetRepositoryPolicyHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceGetRepositoryPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy',
  postXAmzTargetSpencerFrontendServiceGetRepositoryPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
