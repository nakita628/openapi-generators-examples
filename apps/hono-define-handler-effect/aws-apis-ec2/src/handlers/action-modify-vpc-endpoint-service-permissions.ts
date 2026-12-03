import { Hono } from 'hono'
import {
  getActionModifyVpcEndpointServicePermissionsHandler,
  postActionModifyVpcEndpointServicePermissionsHandler,
} from '../routes'

export const actionModifyVpcEndpointServicePermissionsHandler = new Hono()
  .get(
    '/#Action=ModifyVpcEndpointServicePermissions',
    getActionModifyVpcEndpointServicePermissionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVpcEndpointServicePermissions',
    postActionModifyVpcEndpointServicePermissionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
