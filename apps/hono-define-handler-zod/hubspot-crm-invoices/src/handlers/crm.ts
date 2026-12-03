import { Hono } from 'hono'
import {
  getCrmObjects202609InvoicesHandler,
  postCrmObjects202609InvoicesHandler,
  postCrmObjects202609InvoicesBatchArchiveHandler,
  postCrmObjects202609InvoicesBatchCreateHandler,
  postCrmObjects202609InvoicesBatchReadHandler,
  postCrmObjects202609InvoicesBatchUpdateHandler,
  postCrmObjects202609InvoicesBatchUpsertHandler,
  postCrmObjects202609InvoicesGdprDeleteHandler,
  postCrmObjects202609InvoicesMergeHandler,
  postCrmObjects202609InvoicesSearchHandler,
  getCrmObjects202609InvoicesInvoiceIdHandler,
  deleteCrmObjects202609InvoicesInvoiceIdHandler,
  patchCrmObjects202609InvoicesInvoiceIdHandler,
  getCrmObjects202609InvoicesInvoiceIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/invoices',
    getCrmObjects202609InvoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/invoices',
    postCrmObjects202609InvoicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/invoices/batch/archive',
    postCrmObjects202609InvoicesBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/invoices/batch/create',
    postCrmObjects202609InvoicesBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/invoices/batch/read',
    postCrmObjects202609InvoicesBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/invoices/batch/update',
    postCrmObjects202609InvoicesBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/invoices/batch/upsert',
    postCrmObjects202609InvoicesBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/invoices/gdpr-delete',
    postCrmObjects202609InvoicesGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/invoices/merge',
    postCrmObjects202609InvoicesMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/invoices/search',
    postCrmObjects202609InvoicesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/invoices/:invoiceId',
    getCrmObjects202609InvoicesInvoiceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/invoices/:invoiceId',
    deleteCrmObjects202609InvoicesInvoiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/invoices/:invoiceId',
    patchCrmObjects202609InvoicesInvoiceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/invoices/:invoiceId/associations/:toObjectType',
    getCrmObjects202609InvoicesInvoiceIdAssociationsToObjectTypeHandler(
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
