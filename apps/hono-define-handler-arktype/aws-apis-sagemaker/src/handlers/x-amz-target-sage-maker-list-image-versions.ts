import { Hono } from 'hono'
import { postXAmzTargetSageMakerListImageVersionsHandler } from '../routes'

export const xAmzTargetSageMakerListImageVersionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListImageVersions',
  postXAmzTargetSageMakerListImageVersionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
