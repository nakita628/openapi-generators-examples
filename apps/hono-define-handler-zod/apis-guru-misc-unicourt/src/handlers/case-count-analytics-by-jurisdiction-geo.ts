import { Hono } from 'hono'
import { getCaseCountAnalyticsByJurisdictionGeoHandler } from '../routes'

export const caseCountAnalyticsByJurisdictionGeoHandler = new Hono().get(
  '/caseCountAnalyticsByJurisdictionGeo',
  getCaseCountAnalyticsByJurisdictionGeoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
