import { Hono } from 'hono'
import {
  getV1NotesHandler,
  postV1NotesHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  postV1ParentPermissionsBatchCreateHandler,
  postV1ParentPermissionsBatchDeleteHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/notes',
    getV1NotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/notes',
    postV1NotesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/permissions:batchCreate',
    postV1ParentPermissionsBatchCreateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/permissions:batchDelete',
    postV1ParentPermissionsBatchDeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
