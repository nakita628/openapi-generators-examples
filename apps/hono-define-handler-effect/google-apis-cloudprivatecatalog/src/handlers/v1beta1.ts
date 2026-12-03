import { Hono } from 'hono'
import {
  getV1beta1ResourceCatalogsSearchHandler,
  getV1beta1ResourceProductsSearchHandler,
  getV1beta1ResourceVersionsSearchHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:resource/catalogs:search',
    getV1beta1ResourceCatalogsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:resource/products:search',
    getV1beta1ResourceProductsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:resource/versions:search',
    getV1beta1ResourceVersionsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
