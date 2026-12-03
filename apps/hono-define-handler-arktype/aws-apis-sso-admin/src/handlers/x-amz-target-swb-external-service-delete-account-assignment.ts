import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceDeleteAccountAssignmentHandler } from '../routes'

export const xAmzTargetSwbExternalServiceDeleteAccountAssignmentHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.DeleteAccountAssignment',
  postXAmzTargetSWBExternalServiceDeleteAccountAssignmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
