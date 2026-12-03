import { Hono } from 'hono'
import {
  getMemberHandler,
  getMemberBioguideIdHandler,
  getMemberBioguideIdSponsoredLegislationHandler,
  getMemberBioguideIdCosponsoredLegislationHandler,
  getMemberCongressCongressHandler,
  getMemberStateCodeHandler,
  getMemberStateCodeDistrictHandler,
  getMemberCongressCongressStateCodeDistrictHandler,
} from '../routes'

export const memberHandler = new Hono()
  .get(
    '/member',
    getMemberHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/member/:bioguideId',
    getMemberBioguideIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/member/:bioguideId/sponsored-legislation',
    getMemberBioguideIdSponsoredLegislationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/member/:bioguideId/cosponsored-legislation',
    getMemberBioguideIdCosponsoredLegislationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/member/congress/:congress',
    getMemberCongressCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/member/:stateCode',
    getMemberStateCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/member/:stateCode/:district',
    getMemberStateCodeDistrictHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/member/congress/:congress/:stateCode/:district',
    getMemberCongressCongressStateCodeDistrictHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
