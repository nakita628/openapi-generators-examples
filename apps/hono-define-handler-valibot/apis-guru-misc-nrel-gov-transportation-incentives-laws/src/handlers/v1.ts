import { Hono } from 'hono'
import {
  getV1CategoryListOutputFormatHandler,
  getV1PocsOutputFormatHandler,
  getV1IdOutputFormatHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/category-list.:output_format',
    getV1CategoryListOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/pocs.:output_format',
    getV1PocsOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:id.:output_format',
    getV1IdOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
