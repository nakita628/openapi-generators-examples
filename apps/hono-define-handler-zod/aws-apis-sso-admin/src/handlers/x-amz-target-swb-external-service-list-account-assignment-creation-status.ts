import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatusHandler } from '../routes'

export const xAmzTargetSwbExternalServiceListAccountAssignmentCreationStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus',
    postXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatusHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
