import { Hono } from 'hono'
import { getV1beta1ParentActivitiesQueryHandler } from '../routes'

export const v1beta1Handler = new Hono().get(
  '/v1beta1/:parent/activities:query',
  getV1beta1ParentActivitiesQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
