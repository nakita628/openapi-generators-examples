import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDescribeOrganizationHandler } from '../routes'

export const xAmzTargetWorkMailServiceDescribeOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DescribeOrganization',
  postXAmzTargetWorkMailServiceDescribeOrganizationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
