import { Hono } from 'hono'
import {
  postNamespaceHandler,
  getNamespaceNamespaceNameHandler,
  postNamespaceNamespaceNameHandler,
  deleteNamespaceNamespaceNameHandler,
} from '../routes'

export const namespaceHandler = new Hono()
  .post(
    '/namespace',
    postNamespaceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/namespace/:namespaceName',
    getNamespaceNamespaceNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/namespace/:namespaceName',
    postNamespaceNamespaceNameHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/namespace/:namespaceName',
    deleteNamespaceNamespaceNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
