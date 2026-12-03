import { Hono } from 'hono'
import {
  getCrmObjects202609QuotesHandler,
  postCrmObjects202609QuotesHandler,
  postCrmObjects202609QuotesBatchArchiveHandler,
  postCrmObjects202609QuotesBatchCreateHandler,
  postCrmObjects202609QuotesBatchReadHandler,
  postCrmObjects202609QuotesBatchUpdateHandler,
  postCrmObjects202609QuotesBatchUpsertHandler,
  postCrmObjects202609QuotesGdprDeleteHandler,
  postCrmObjects202609QuotesMergeHandler,
  postCrmObjects202609QuotesSearchHandler,
  getCrmObjects202609QuotesQuoteIdHandler,
  deleteCrmObjects202609QuotesQuoteIdHandler,
  patchCrmObjects202609QuotesQuoteIdHandler,
  getCrmObjects202609QuotesQuoteIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/quotes',
    getCrmObjects202609QuotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/quotes',
    postCrmObjects202609QuotesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/quotes/batch/archive',
    postCrmObjects202609QuotesBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/quotes/batch/create',
    postCrmObjects202609QuotesBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/quotes/batch/read',
    postCrmObjects202609QuotesBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/quotes/batch/update',
    postCrmObjects202609QuotesBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/quotes/batch/upsert',
    postCrmObjects202609QuotesBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/quotes/gdpr-delete',
    postCrmObjects202609QuotesGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/quotes/merge',
    postCrmObjects202609QuotesMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/quotes/search',
    postCrmObjects202609QuotesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/quotes/:quoteId',
    getCrmObjects202609QuotesQuoteIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/quotes/:quoteId',
    deleteCrmObjects202609QuotesQuoteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/quotes/:quoteId',
    patchCrmObjects202609QuotesQuoteIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/quotes/:quoteId/associations/:toObjectType',
    getCrmObjects202609QuotesQuoteIdAssociationsToObjectTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/crm/objects/2026-09/:fromObjectType/:fromObjectId/associations/default/:toObjectType/:toObjectId',
    putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
