import { Hono } from 'hono'
import { getV1EntitiesSearchHandler } from '../routes'

export const v1Handler = new Hono().get(
  '/v1/entities:search',
  getV1EntitiesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
