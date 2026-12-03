import { Hono } from 'hono'
import {
  getActionPutRolePermissionsBoundaryHandler,
  postActionPutRolePermissionsBoundaryHandler,
} from '../routes'

export const actionPutRolePermissionsBoundaryHandler = new Hono()
  .get(
    '/#Action=PutRolePermissionsBoundary',
    getActionPutRolePermissionsBoundaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutRolePermissionsBoundary',
    postActionPutRolePermissionsBoundaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
