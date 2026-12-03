import { Hono } from 'hono'
import {
  postPriceVariantsPriceVariantIdDeleteHandler,
  getPriceVariantsHandler,
  postPriceVariantsHandler,
  getPriceVariantsPriceVariantIdHandler,
  postPriceVariantsPriceVariantIdHandler,
} from '../routes'

export const priceVariantsHandler = new Hono()
  .post(
    '/price_variants/:price-variant-id/delete',
    postPriceVariantsPriceVariantIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/price_variants',
    getPriceVariantsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/price_variants',
    postPriceVariantsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/price_variants/:price-variant-id',
    getPriceVariantsPriceVariantIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/price_variants/:price-variant-id',
    postPriceVariantsPriceVariantIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
