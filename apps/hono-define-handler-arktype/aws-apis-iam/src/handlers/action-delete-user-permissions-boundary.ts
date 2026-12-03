import { Hono } from 'hono'
import {
  getActionDeleteUserPermissionsBoundaryHandler,
  postActionDeleteUserPermissionsBoundaryHandler,
} from '../routes'

export const actionDeleteUserPermissionsBoundaryHandler = new Hono()
  .get(
    '/#Action=DeleteUserPermissionsBoundary',
    getActionDeleteUserPermissionsBoundaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteUserPermissionsBoundary',
    postActionDeleteUserPermissionsBoundaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
