import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceListPermissionSetsHandler } from '../routes'

export const xAmzTargetSwbExternalServiceListPermissionSetsHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.ListPermissionSets',
  postXAmzTargetSWBExternalServiceListPermissionSetsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
