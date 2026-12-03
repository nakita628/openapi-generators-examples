import { Hono } from 'hono'
import { getVariantsHandler, getVariantsVariantHandler } from '../routes'

export const variantsHandler = new Hono()
  .get(
    '/variants',
    getVariantsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/variants/:variant',
    getVariantsVariantHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
