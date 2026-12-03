import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeDomainHandler } from '../routes'

export const xAmzTargetSageMakerDescribeDomainHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeDomain',
  postXAmzTargetSageMakerDescribeDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
