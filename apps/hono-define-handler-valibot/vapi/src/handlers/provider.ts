import { Hono } from 'hono'
import {
  getProviderProviderResourceNameHandler,
  postProviderProviderResourceNameHandler,
  getProviderProviderResourceNameIdHandler,
  deleteProviderProviderResourceNameIdHandler,
  patchProviderProviderResourceNameIdHandler,
} from '../routes'

export const providerHandler = new Hono()
  .get(
    '/provider/:provider/:resourceName',
    getProviderProviderResourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/provider/:provider/:resourceName',
    postProviderProviderResourceNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/provider/:provider/:resourceName/:id',
    getProviderProviderResourceNameIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/provider/:provider/:resourceName/:id',
    deleteProviderProviderResourceNameIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/provider/:provider/:resourceName/:id',
    patchProviderProviderResourceNameIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
