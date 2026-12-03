import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreatePresignedDomainUrlHandler } from '../routes'

export const xAmzTargetSageMakerCreatePresignedDomainUrlHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreatePresignedDomainUrl',
  postXAmzTargetSageMakerCreatePresignedDomainUrlHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
