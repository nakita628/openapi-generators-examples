import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatusHandler } from '../routes'

export const xAmzTargetSwbExternalServiceListAccountAssignmentDeletionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus',
    postXAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatusHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
