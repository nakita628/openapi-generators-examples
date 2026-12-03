import { Hono } from 'hono'
import {
  getApiV1BillTypesHandler,
  getApiV1BillsHandler,
  getApiV1BillsBillIdHandler,
  getApiV1BillsBillIdNewsArticlesHandler,
  getApiV1BillsBillIdPublicationsHandler,
  getApiV1BillsBillIdStagesHandler,
  getApiV1BillsBillIdStagesBillStageIdHandler,
  getApiV1BillsBillIdStagesBillStageIdAmendmentsHandler,
  getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdHandler,
  getApiV1BillsBillIdStagesStageIdPublicationsHandler,
  getApiV1PublicationTypesHandler,
  getApiV1PublicationsPublicationIdDocumentsDocumentIdHandler,
  getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadHandler,
  getApiV1RssBillsIdRssHandler,
  getApiV1RssAllbillsRssHandler,
  getApiV1RssPrivatebillsRssHandler,
  getApiV1RssPublicbillsRssHandler,
  getApiV1SittingsHandler,
  getApiV1StagesHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/BillTypes',
    getApiV1BillTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Bills',
    getApiV1BillsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Bills/:billId',
    getApiV1BillsBillIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Bills/:billId/NewsArticles',
    getApiV1BillsBillIdNewsArticlesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Bills/:billId/Publications',
    getApiV1BillsBillIdPublicationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Bills/:billId/Stages',
    getApiV1BillsBillIdStagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Bills/:billId/Stages/:billStageId',
    getApiV1BillsBillIdStagesBillStageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Bills/:billId/Stages/:billStageId/Amendments',
    getApiV1BillsBillIdStagesBillStageIdAmendmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Bills/:billId/Stages/:billStageId/Amendments/:amendmentId',
    getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Bills/:billId/Stages/:stageId/Publications',
    getApiV1BillsBillIdStagesStageIdPublicationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/PublicationTypes',
    getApiV1PublicationTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Publications/:publicationId/Documents/:documentId',
    getApiV1PublicationsPublicationIdDocumentsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Publications/:publicationId/Documents/:documentId/Download',
    getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Rss/Bills/:id.rss',
    getApiV1RssBillsIdRssHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Rss/allbills.rss',
    getApiV1RssAllbillsRssHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Rss/privatebills.rss',
    getApiV1RssPrivatebillsRssHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Rss/publicbills.rss',
    getApiV1RssPublicbillsRssHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Sittings',
    getApiV1SittingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Stages',
    getApiV1StagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
