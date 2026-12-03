import { Hono } from 'hono'
import { getNormPartySearchHandler, getNormPartySearchNormPartySearchIdHandler } from '../routes'

export const normPartySearchHandler = new Hono()
  .get(
    '/normPartySearch',
    getNormPartySearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normPartySearch/:normPartySearchId',
    getNormPartySearchNormPartySearchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
