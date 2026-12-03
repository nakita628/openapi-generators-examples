import { Hono } from 'hono'
import {
  postAllowlistsAddHandler,
  postAllowlistsListHandler,
  postAllowlistsDeleteHandler,
} from '../routes'

export const allowlistsHandler = new Hono()
  .post(
    '/allowlists/add',
    postAllowlistsAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/allowlists/list',
    postAllowlistsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/allowlists/delete',
    postAllowlistsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
