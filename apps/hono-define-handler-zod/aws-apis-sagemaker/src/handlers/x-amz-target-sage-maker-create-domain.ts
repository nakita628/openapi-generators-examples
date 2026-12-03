import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateDomainHandler } from '../routes'

export const xAmzTargetSageMakerCreateDomainHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateDomain',
  postXAmzTargetSageMakerCreateDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
