import { Hono } from 'hono'
import {
  getV1alpha1TablesHandler,
  getV1alpha1WorkspacesHandler,
  getV1alpha1NameHandler,
  deleteV1alpha1NameHandler,
  patchV1alpha1NameHandler,
  getV1alpha1ParentRowsHandler,
  postV1alpha1ParentRowsHandler,
  postV1alpha1ParentRowsBatchCreateHandler,
  postV1alpha1ParentRowsBatchDeleteHandler,
  postV1alpha1ParentRowsBatchUpdateHandler,
} from '../routes'

export const v1alpha1Handler = new Hono()
  .get(
    '/v1alpha1/tables',
    getV1alpha1TablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/workspaces',
    getV1alpha1WorkspacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:name',
    getV1alpha1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1alpha1/:name',
    deleteV1alpha1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1alpha1/:name',
    patchV1alpha1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/rows',
    getV1alpha1ParentRowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/rows',
    postV1alpha1ParentRowsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/rows:batchCreate',
    postV1alpha1ParentRowsBatchCreateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/rows:batchDelete',
    postV1alpha1ParentRowsBatchDeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/rows:batchUpdate',
    postV1alpha1ParentRowsBatchUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
