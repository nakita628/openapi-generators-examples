import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceDescribePermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceDescribePermissionSetHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.DescribePermissionSet',
  postXAmzTargetSWBExternalServiceDescribePermissionSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
