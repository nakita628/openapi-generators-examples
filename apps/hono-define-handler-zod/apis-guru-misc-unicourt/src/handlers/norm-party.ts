import { Hono } from 'hono'
import {
  getNormPartyNormPartyIdHandler,
  getNormPartyNormPartyIdAssociatedNormAttorneysHandler,
  getNormPartyNormPartyIdAssociatedNormJudgesHandler,
  getNormPartyNormPartyIdAssociatedNormLawFirmsHandler,
  getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyHandler,
} from '../routes'

export const normPartyHandler = new Hono()
  .get(
    '/normParty/:normPartyId',
    getNormPartyNormPartyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normParty/:normPartyId/associatedNormAttorneys',
    getNormPartyNormPartyIdAssociatedNormAttorneysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normParty/:normPartyId/associatedNormJudges',
    getNormPartyNormPartyIdAssociatedNormJudgesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normParty/:normPartyId/associatedNormLawFirms',
    getNormPartyNormPartyIdAssociatedNormLawFirmsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normParty/:normPartyId/caseCountAnalyticsByOpposingNormParty',
    getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
