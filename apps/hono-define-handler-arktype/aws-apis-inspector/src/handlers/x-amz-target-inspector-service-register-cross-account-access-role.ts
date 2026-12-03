import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceRegisterCrossAccountAccessRoleHandler } from '../routes'

export const xAmzTargetInspectorServiceRegisterCrossAccountAccessRoleHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole',
  postXAmzTargetInspectorServiceRegisterCrossAccountAccessRoleHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
