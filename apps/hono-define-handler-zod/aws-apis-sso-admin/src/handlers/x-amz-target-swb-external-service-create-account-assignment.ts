import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceCreateAccountAssignmentHandler } from '../routes'

export const xAmzTargetSwbExternalServiceCreateAccountAssignmentHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.CreateAccountAssignment',
  postXAmzTargetSWBExternalServiceCreateAccountAssignmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
