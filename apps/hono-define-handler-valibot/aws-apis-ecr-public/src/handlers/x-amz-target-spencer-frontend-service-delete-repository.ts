import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceDeleteRepositoryHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceDeleteRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.DeleteRepository',
  postXAmzTargetSpencerFrontendServiceDeleteRepositoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
