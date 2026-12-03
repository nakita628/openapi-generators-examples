import { Hono } from 'hono'
import {
  getActionModifyClusterIamRolesHandler,
  postActionModifyClusterIamRolesHandler,
} from '../routes'

export const actionModifyClusterIamRolesHandler = new Hono()
  .get(
    '/#Action=ModifyClusterIamRoles',
    getActionModifyClusterIamRolesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyClusterIamRoles',
    postActionModifyClusterIamRolesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
