import { Hono } from 'hono'
import {
  getActionDeleteRolePermissionsBoundaryHandler,
  postActionDeleteRolePermissionsBoundaryHandler,
} from '../routes'

export const actionDeleteRolePermissionsBoundaryHandler = new Hono()
  .get(
    '/#Action=DeleteRolePermissionsBoundary',
    getActionDeleteRolePermissionsBoundaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteRolePermissionsBoundary',
    postActionDeleteRolePermissionsBoundaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
