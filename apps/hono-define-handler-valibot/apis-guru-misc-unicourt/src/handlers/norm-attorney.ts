import { Hono } from 'hono'
import {
  getNormAttorneyNormAttorneyIdHandler,
  getNormAttorneyNormAttorneyIdAssociatedNormJudgesHandler,
  getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsHandler,
  getNormAttorneyNormAttorneyIdAssociatedNormPartiesHandler,
  getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyHandler,
} from '../routes'

export const normAttorneyHandler = new Hono()
  .get(
    '/normAttorney/:normAttorneyId',
    getNormAttorneyNormAttorneyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normAttorney/:normAttorneyId/associatedNormJudges',
    getNormAttorneyNormAttorneyIdAssociatedNormJudgesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normAttorney/:normAttorneyId/associatedNormLawFirms',
    getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normAttorney/:normAttorneyId/associatedNormParties',
    getNormAttorneyNormAttorneyIdAssociatedNormPartiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normAttorney/:normAttorneyId/caseCountAnalyticsByOpposingNormAttorney',
    getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
