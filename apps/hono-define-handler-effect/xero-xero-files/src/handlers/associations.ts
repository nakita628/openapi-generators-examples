import { Hono } from 'hono'
import { getAssociationsObjectIdHandler, getAssociationsCountHandler } from '../routes'

export const associationsHandler = new Hono()
  .get(
    '/Associations/:ObjectId',
    getAssociationsObjectIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Associations/Count',
    getAssociationsCountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
