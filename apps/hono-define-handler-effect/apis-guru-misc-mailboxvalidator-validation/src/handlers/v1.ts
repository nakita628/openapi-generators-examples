import { Hono } from 'hono'
import { getV1ValidationSingleHandler } from '../routes'

export const v1Handler = new Hono().get(
  '/v1/validation/single',
  getV1ValidationSingleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
