import { Hono } from 'hono'
import {
  getNormJudgeNormJudgeIdHandler,
  getNormJudgeNormJudgeIdAssociatedNormAttorneysHandler,
  getNormJudgeNormJudgeIdAssociatedNormLawFirmsHandler,
  getNormJudgeNormJudgeIdAssociatedNormPartiesHandler,
} from '../routes'

export const normJudgeHandler = new Hono()
  .get(
    '/normJudge/:normJudgeId',
    getNormJudgeNormJudgeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normJudge/:normJudgeId/associatedNormAttorneys',
    getNormJudgeNormJudgeIdAssociatedNormAttorneysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normJudge/:normJudgeId/associatedNormLawFirms',
    getNormJudgeNormJudgeIdAssociatedNormLawFirmsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normJudge/:normJudgeId/associatedNormParties',
    getNormJudgeNormJudgeIdAssociatedNormPartiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
