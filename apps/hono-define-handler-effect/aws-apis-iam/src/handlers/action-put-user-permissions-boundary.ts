import { Hono } from 'hono'
import {
  getActionPutUserPermissionsBoundaryHandler,
  postActionPutUserPermissionsBoundaryHandler,
} from '../routes'

export const actionPutUserPermissionsBoundaryHandler = new Hono()
  .get(
    '/#Action=PutUserPermissionsBoundary',
    getActionPutUserPermissionsBoundaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutUserPermissionsBoundary',
    postActionPutUserPermissionsBoundaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
