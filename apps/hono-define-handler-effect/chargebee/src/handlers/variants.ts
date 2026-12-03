import { Hono } from 'hono'
import {
  getVariantsProductVariantIdHandler,
  postVariantsProductVariantIdHandler,
  postVariantsProductVariantIdDeleteHandler,
} from '../routes'

export const variantsHandler = new Hono()
  .get(
    '/variants/:product-variant-id',
    getVariantsProductVariantIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/variants/:product-variant-id',
    postVariantsProductVariantIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/variants/:product-variant-id/delete',
    postVariantsProductVariantIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
