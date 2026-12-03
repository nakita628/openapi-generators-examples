import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceListInstancesHandler } from '../routes'

export const xAmzTargetSwbExternalServiceListInstancesHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.ListInstances',
  postXAmzTargetSWBExternalServiceListInstancesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
