import { Hono } from 'hono'
import {
  getCaseCaseIdHandler,
  getCaseCaseIdAttorneysHandler,
  getCaseCaseIdDocketEntriesHandler,
  getCaseCaseIdDocketEntriesPrimaryDocumentsHandler,
  getCaseCaseIdDocketEntriesSecondaryDocumentsHandler,
  getCaseCaseIdDocumentsHandler,
  getCaseCaseIdHearingsHandler,
  getCaseCaseIdJudgesHandler,
  getCaseCaseIdPartiesHandler,
  getCaseCaseIdRelatedCasesHandler,
} from '../routes'

export const caseHandler = new Hono()
  .get(
    '/case/:caseId',
    getCaseCaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/case/:caseId/attorneys',
    getCaseCaseIdAttorneysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/case/:caseId/docketEntries',
    getCaseCaseIdDocketEntriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/case/:caseId/docketEntries/primaryDocuments',
    getCaseCaseIdDocketEntriesPrimaryDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/case/:caseId/docketEntries/secondaryDocuments',
    getCaseCaseIdDocketEntriesSecondaryDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/case/:caseId/documents',
    getCaseCaseIdDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/case/:caseId/hearings',
    getCaseCaseIdHearingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/case/:caseId/judges',
    getCaseCaseIdJudgesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/case/:caseId/parties',
    getCaseCaseIdPartiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/case/:caseId/relatedCases',
    getCaseCaseIdRelatedCasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
