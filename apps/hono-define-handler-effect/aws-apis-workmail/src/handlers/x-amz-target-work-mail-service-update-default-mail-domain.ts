import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceUpdateDefaultMailDomainHandler } from '../routes'

export const xAmzTargetWorkMailServiceUpdateDefaultMailDomainHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain',
  postXAmzTargetWorkMailServiceUpdateDefaultMailDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
