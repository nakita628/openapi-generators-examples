import { Hono } from 'hono'
import {
  getCrmObjects202609CommercePaymentsHandler,
  postCrmObjects202609CommercePaymentsHandler,
  postCrmObjects202609CommercePaymentsBatchArchiveHandler,
  postCrmObjects202609CommercePaymentsBatchCreateHandler,
  postCrmObjects202609CommercePaymentsBatchReadHandler,
  postCrmObjects202609CommercePaymentsBatchUpdateHandler,
  postCrmObjects202609CommercePaymentsBatchUpsertHandler,
  postCrmObjects202609CommercePaymentsGdprDeleteHandler,
  postCrmObjects202609CommercePaymentsMergeHandler,
  postCrmObjects202609CommercePaymentsSearchHandler,
  getCrmObjects202609CommercePaymentsCommercePaymentIdHandler,
  deleteCrmObjects202609CommercePaymentsCommercePaymentIdHandler,
  patchCrmObjects202609CommercePaymentsCommercePaymentIdHandler,
  getCrmObjects202609CommercePaymentsCommercePaymentIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/commerce_payments',
    getCrmObjects202609CommercePaymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/commerce_payments',
    postCrmObjects202609CommercePaymentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/commerce_payments/batch/archive',
    postCrmObjects202609CommercePaymentsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/commerce_payments/batch/create',
    postCrmObjects202609CommercePaymentsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/commerce_payments/batch/read',
    postCrmObjects202609CommercePaymentsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/commerce_payments/batch/update',
    postCrmObjects202609CommercePaymentsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/commerce_payments/batch/upsert',
    postCrmObjects202609CommercePaymentsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/commerce_payments/gdpr-delete',
    postCrmObjects202609CommercePaymentsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/commerce_payments/merge',
    postCrmObjects202609CommercePaymentsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/commerce_payments/search',
    postCrmObjects202609CommercePaymentsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/commerce_payments/:commercePaymentId',
    getCrmObjects202609CommercePaymentsCommercePaymentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/commerce_payments/:commercePaymentId',
    deleteCrmObjects202609CommercePaymentsCommercePaymentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/commerce_payments/:commercePaymentId',
    patchCrmObjects202609CommercePaymentsCommercePaymentIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crm/objects/2026-09/commerce_payments/:commercePaymentId/associations/:toObjectType',
    getCrmObjects202609CommercePaymentsCommercePaymentIdAssociationsToObjectTypeHandler(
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
