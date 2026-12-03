import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateDomainHandler } from '../routes'

export const xAmzTargetSageMakerUpdateDomainHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateDomain',
  postXAmzTargetSageMakerUpdateDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
