import { Hono } from 'hono'
import { postXAmzTargetAppRunnerAssociateCustomDomainHandler } from '../routes'

export const xAmzTargetAppRunnerAssociateCustomDomainHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.AssociateCustomDomain',
  postXAmzTargetAppRunnerAssociateCustomDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
