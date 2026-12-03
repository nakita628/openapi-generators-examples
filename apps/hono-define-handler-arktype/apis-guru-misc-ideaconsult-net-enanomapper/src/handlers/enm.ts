import { Hono } from 'hono'
import {
  getEnmDbInvestigationHandler,
  getEnmDbQueryCompoundTermRepresentationHandler,
  getEnmDbQuerySimilarityHandler,
  getEnmDbQuerySmartsHandler,
  getEnmDbQueryStudyHandler,
  getEnmDbSubstanceHandler,
  getEnmDbSubstanceUuidHandler,
  getEnmDbSubstanceUuidCompositionHandler,
  getEnmDbSubstanceUuidStructuresHandler,
  getEnmDbSubstanceUuidStudyHandler,
  getEnmDbSubstanceUuidStudySummaryHandler,
} from '../routes'

export const enmHandler = new Hono()
  .get(
    '/enm/:db/investigation',
    getEnmDbInvestigationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enm/:db/query/compound/:term/:representation',
    getEnmDbQueryCompoundTermRepresentationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enm/:db/query/similarity',
    getEnmDbQuerySimilarityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enm/:db/query/smarts',
    getEnmDbQuerySmartsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enm/:db/query/study',
    getEnmDbQueryStudyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enm/:db/substance',
    getEnmDbSubstanceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enm/:db/substance/:uuid',
    getEnmDbSubstanceUuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enm/:db/substance/:uuid/composition',
    getEnmDbSubstanceUuidCompositionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enm/:db/substance/:uuid/structures',
    getEnmDbSubstanceUuidStructuresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enm/:db/substance/:uuid/study',
    getEnmDbSubstanceUuidStudyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enm/:db/substance/:uuid/studySummary',
    getEnmDbSubstanceUuidStudySummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
