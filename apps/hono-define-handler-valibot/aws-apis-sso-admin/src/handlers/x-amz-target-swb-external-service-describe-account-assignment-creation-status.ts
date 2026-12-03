import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusHandler } from '../routes'

export const xAmzTargetSwbExternalServiceDescribeAccountAssignmentCreationStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus',
    postXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
