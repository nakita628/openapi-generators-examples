import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceCreateRepositoryHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceCreateRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.CreateRepository',
  postXAmzTargetSpencerFrontendServiceCreateRepositoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
