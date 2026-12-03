import { Hono } from 'hono'
import { postV3LogImpressionsHandler } from '../routes'

export const v3LogImpressionsHandler = new Hono().post(
  '/v3:logImpressions',
  postV3LogImpressionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
