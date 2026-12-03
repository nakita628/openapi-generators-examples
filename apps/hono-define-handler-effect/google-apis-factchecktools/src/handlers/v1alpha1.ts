import { Hono } from 'hono'
import {
  getV1alpha1ClaimsSearchHandler,
  getV1alpha1PagesHandler,
  postV1alpha1PagesHandler,
  getV1alpha1NameHandler,
  putV1alpha1NameHandler,
  deleteV1alpha1NameHandler,
} from '../routes'

export const v1alpha1Handler = new Hono()
  .get(
    '/v1alpha1/claims:search',
    getV1alpha1ClaimsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/pages',
    getV1alpha1PagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/pages',
    postV1alpha1PagesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:name',
    getV1alpha1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1alpha1/:name',
    putV1alpha1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1alpha1/:name',
    deleteV1alpha1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
