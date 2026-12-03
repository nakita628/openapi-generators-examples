import { Hono } from 'hono'
import {
  getNormLawFirmNormLawFirmIdHandler,
  getNormLawFirmNormLawFirmIdAssociatedNormAttorneysHandler,
  getNormLawFirmNormLawFirmIdAssociatedNormJudgesHandler,
  getNormLawFirmNormLawFirmIdAssociatedNormPartiesHandler,
  getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmHandler,
} from '../routes'

export const normLawFirmHandler = new Hono()
  .get(
    '/normLawFirm/:normLawFirmId',
    getNormLawFirmNormLawFirmIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normLawFirm/:normLawFirmId/associatedNormAttorneys',
    getNormLawFirmNormLawFirmIdAssociatedNormAttorneysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normLawFirm/:normLawFirmId/associatedNormJudges',
    getNormLawFirmNormLawFirmIdAssociatedNormJudgesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normLawFirm/:normLawFirmId/associatedNormParties',
    getNormLawFirmNormLawFirmIdAssociatedNormPartiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normLawFirm/:normLawFirmId/caseCountAnalyticsByOpposingNormLawFirm',
    getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
