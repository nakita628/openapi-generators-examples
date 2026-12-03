import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusHandler } from '../routes'

export const xAmzTargetSwbExternalServiceDescribeAccountAssignmentDeletionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus',
    postXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
