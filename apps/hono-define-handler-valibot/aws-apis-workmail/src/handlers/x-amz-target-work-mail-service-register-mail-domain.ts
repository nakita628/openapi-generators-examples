import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceRegisterMailDomainHandler } from '../routes'

export const xAmzTargetWorkMailServiceRegisterMailDomainHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.RegisterMailDomain',
  postXAmzTargetWorkMailServiceRegisterMailDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
