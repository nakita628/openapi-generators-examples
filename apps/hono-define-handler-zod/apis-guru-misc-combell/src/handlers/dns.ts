import { Hono } from 'hono'
import {
  getDnsDomainNameRecordsHandler,
  postDnsDomainNameRecordsHandler,
  getDnsDomainNameRecordsRecordIdHandler,
  putDnsDomainNameRecordsRecordIdHandler,
  deleteDnsDomainNameRecordsRecordIdHandler,
} from '../routes'

export const dnsHandler = new Hono()
  .get(
    '/dns/:domainName/records',
    getDnsDomainNameRecordsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dns/:domainName/records',
    postDnsDomainNameRecordsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dns/:domainName/records/:recordId',
    getDnsDomainNameRecordsRecordIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dns/:domainName/records/:recordId',
    putDnsDomainNameRecordsRecordIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dns/:domainName/records/:recordId',
    deleteDnsDomainNameRecordsRecordIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
