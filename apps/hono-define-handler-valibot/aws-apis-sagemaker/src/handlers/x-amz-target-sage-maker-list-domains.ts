import { Hono } from 'hono'
import { postXAmzTargetSageMakerListDomainsHandler } from '../routes'

export const xAmzTargetSageMakerListDomainsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListDomains',
  postXAmzTargetSageMakerListDomainsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
