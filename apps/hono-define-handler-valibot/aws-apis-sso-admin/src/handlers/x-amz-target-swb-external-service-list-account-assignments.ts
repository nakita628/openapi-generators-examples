import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceListAccountAssignmentsHandler } from '../routes'

export const xAmzTargetSwbExternalServiceListAccountAssignmentsHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.ListAccountAssignments',
  postXAmzTargetSWBExternalServiceListAccountAssignmentsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
