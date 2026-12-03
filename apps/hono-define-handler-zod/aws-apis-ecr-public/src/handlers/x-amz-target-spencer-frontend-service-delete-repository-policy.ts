import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy',
  postXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
