import { Hono } from 'hono'
import {
  getV1DomainsHandler,
  getV1DomainsAgreementsHandler,
  getV1DomainsAvailableHandler,
  postV1DomainsAvailableHandler,
  postV1DomainsContactsValidateHandler,
  postV1DomainsPurchaseHandler,
  getV1DomainsPurchaseSchemaTldHandler,
  postV1DomainsPurchaseValidateHandler,
  getV1DomainsSuggestHandler,
  getV1DomainsTldsHandler,
  getV1DomainsDomainHandler,
  deleteV1DomainsDomainHandler,
  patchV1DomainsDomainHandler,
  patchV1DomainsDomainContactsHandler,
  deleteV1DomainsDomainPrivacyHandler,
  postV1DomainsDomainPrivacyPurchaseHandler,
  putV1DomainsDomainRecordsHandler,
  patchV1DomainsDomainRecordsHandler,
  putV1DomainsDomainRecordsTypeHandler,
  getV1DomainsDomainRecordsTypeNameHandler,
  putV1DomainsDomainRecordsTypeNameHandler,
  deleteV1DomainsDomainRecordsTypeNameHandler,
  postV1DomainsDomainRenewHandler,
  postV1DomainsDomainTransferHandler,
  postV1DomainsDomainVerifyRegistrantEmailHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/domains',
    getV1DomainsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/domains/agreements',
    getV1DomainsAgreementsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/domains/available',
    getV1DomainsAvailableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domains/available',
    postV1DomainsAvailableHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domains/contacts/validate',
    postV1DomainsContactsValidateHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domains/purchase',
    postV1DomainsPurchaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/domains/purchase/schema/:tld',
    getV1DomainsPurchaseSchemaTldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domains/purchase/validate',
    postV1DomainsPurchaseValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/domains/suggest',
    getV1DomainsSuggestHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/domains/tlds',
    getV1DomainsTldsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/domains/:domain',
    getV1DomainsDomainHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/domains/:domain',
    deleteV1DomainsDomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/domains/:domain',
    patchV1DomainsDomainHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/domains/:domain/contacts',
    patchV1DomainsDomainContactsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/domains/:domain/privacy',
    deleteV1DomainsDomainPrivacyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domains/:domain/privacy/purchase',
    postV1DomainsDomainPrivacyPurchaseHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/domains/:domain/records',
    putV1DomainsDomainRecordsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/domains/:domain/records',
    patchV1DomainsDomainRecordsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/domains/:domain/records/:type',
    putV1DomainsDomainRecordsTypeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/domains/:domain/records/:type/:name',
    getV1DomainsDomainRecordsTypeNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/domains/:domain/records/:type/:name',
    putV1DomainsDomainRecordsTypeNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/domains/:domain/records/:type/:name',
    deleteV1DomainsDomainRecordsTypeNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domains/:domain/renew',
    postV1DomainsDomainRenewHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domains/:domain/transfer',
    postV1DomainsDomainTransferHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domains/:domain/verifyRegistrantEmail',
    postV1DomainsDomainVerifyRegistrantEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
