import { Hono } from 'hono'
import { getJurisdictionsHandler, getJurisdictionsJurisdictionIdHandler } from '../routes'

export const jurisdictionsHandler = new Hono()
  .get(
    '/jurisdictions',
    getJurisdictionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jurisdictions/:jurisdiction_id',
    getJurisdictionsJurisdictionIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
