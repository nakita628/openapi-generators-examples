import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteDomainHandler } from '../routes'

export const xAmzTargetSageMakerDeleteDomainHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteDomain',
  postXAmzTargetSageMakerDeleteDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
