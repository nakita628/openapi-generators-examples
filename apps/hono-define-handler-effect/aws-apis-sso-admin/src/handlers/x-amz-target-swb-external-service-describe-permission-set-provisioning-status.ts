import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusHandler } from '../routes'

export const xAmzTargetSwbExternalServiceDescribePermissionSetProvisioningStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus',
    postXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
