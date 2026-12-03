import { Hono } from 'hono'
import {
  getDnsDomainDomainIdRecordHandler,
  postDnsDomainDomainIdRecordHandler,
  getDnsDomainHandler,
  postDnsDomainHandler,
  getDnsDomainDomainIdRecordRecordIdHandler,
  putDnsDomainDomainIdRecordRecordIdHandler,
  deleteDnsDomainDomainIdRecordRecordIdHandler,
  getDnsDomainIdZoneHandler,
  getDnsDomainIdHandler,
  deleteDnsDomainIdHandler,
} from '../routes'

export const dnsDomainHandler = new Hono()
  .get(
    '/dns-domain/:domain-id/record',
    getDnsDomainDomainIdRecordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dns-domain/:domain-id/record',
    postDnsDomainDomainIdRecordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dns-domain',
    getDnsDomainHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dns-domain',
    postDnsDomainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dns-domain/:domain-id/record/:record-id',
    getDnsDomainDomainIdRecordRecordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dns-domain/:domain-id/record/:record-id',
    putDnsDomainDomainIdRecordRecordIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dns-domain/:domain-id/record/:record-id',
    deleteDnsDomainDomainIdRecordRecordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dns-domain/:id/zone',
    getDnsDomainIdZoneHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dns-domain/:id',
    getDnsDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dns-domain/:id',
    deleteDnsDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
