import { Hono } from 'hono'
import { getEntityV1Handler, getEntityV1RelationHandler } from '../routes'

export const entityHandler = new Hono()
  .get(
    '/entity/v1',
    getEntityV1Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entity/v1/:relation',
    getEntityV1RelationHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
