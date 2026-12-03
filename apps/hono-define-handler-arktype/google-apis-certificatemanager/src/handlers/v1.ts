import { Hono } from 'hono'
import {
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1NameLocationsHandler,
  getV1NameOperationsHandler,
  postV1NameCancelHandler,
  getV1ParentCertificateIssuanceConfigsHandler,
  postV1ParentCertificateIssuanceConfigsHandler,
  getV1ParentCertificateMapEntriesHandler,
  postV1ParentCertificateMapEntriesHandler,
  getV1ParentCertificateMapsHandler,
  postV1ParentCertificateMapsHandler,
  getV1ParentCertificatesHandler,
  postV1ParentCertificatesHandler,
  getV1ParentDnsAuthorizationsHandler,
  postV1ParentDnsAuthorizationsHandler,
  getV1ParentTrustConfigsHandler,
  postV1ParentTrustConfigsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/locations',
    getV1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/operations',
    getV1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/certificateIssuanceConfigs',
    getV1ParentCertificateIssuanceConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/certificateIssuanceConfigs',
    postV1ParentCertificateIssuanceConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/certificateMapEntries',
    getV1ParentCertificateMapEntriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/certificateMapEntries',
    postV1ParentCertificateMapEntriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/certificateMaps',
    getV1ParentCertificateMapsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/certificateMaps',
    postV1ParentCertificateMapsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/certificates',
    getV1ParentCertificatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/certificates',
    postV1ParentCertificatesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/dnsAuthorizations',
    getV1ParentDnsAuthorizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/dnsAuthorizations',
    postV1ParentDnsAuthorizationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/trustConfigs',
    getV1ParentTrustConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/trustConfigs',
    postV1ParentTrustConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
