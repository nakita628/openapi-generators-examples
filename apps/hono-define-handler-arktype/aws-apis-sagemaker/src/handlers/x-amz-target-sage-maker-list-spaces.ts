import { Hono } from 'hono'
import { postXAmzTargetSageMakerListSpacesHandler } from '../routes'

export const xAmzTargetSageMakerListSpacesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListSpaces',
  postXAmzTargetSageMakerListSpacesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
