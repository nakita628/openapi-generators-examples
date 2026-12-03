import { Hono } from 'hono'
import {
  getCivicinfoV2DivisionsHandler,
  getCivicinfoV2ElectionsHandler,
  getCivicinfoV2RepresentativesHandler,
  getCivicinfoV2RepresentativesOcdIdHandler,
  getCivicinfoV2VoterinfoHandler,
} from '../routes'

export const civicinfoHandler = new Hono()
  .get(
    '/civicinfo/v2/divisions',
    getCivicinfoV2DivisionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/civicinfo/v2/elections',
    getCivicinfoV2ElectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/civicinfo/v2/representatives',
    getCivicinfoV2RepresentativesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/civicinfo/v2/representatives/:ocdId',
    getCivicinfoV2RepresentativesOcdIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/civicinfo/v2/voterinfo',
    getCivicinfoV2VoterinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
