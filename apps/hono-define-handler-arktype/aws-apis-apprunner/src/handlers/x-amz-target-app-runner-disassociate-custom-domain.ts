import { Hono } from 'hono'
import { postXAmzTargetAppRunnerDisassociateCustomDomainHandler } from '../routes'

export const xAmzTargetAppRunnerDisassociateCustomDomainHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DisassociateCustomDomain',
  postXAmzTargetAppRunnerDisassociateCustomDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
