import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  SendersAddDomainRequestSchema,
  SendersCheckDomainRequestSchema,
  SendersDeleteDomainRequestSchema,
  SendersDomainsRequestSchema,
  SendersInfoRequestSchema,
  SendersListRequestSchema,
  SendersTimeSeriesRequestSchema,
  SendersVerifyDomainRequestSchema,
} from '../components'

export const sendersHandler = new Hono()
  .post(
    '/senders/list',
    sValidator('json', Schema.toStandardSchemaV1(SendersListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/domains',
    sValidator('json', Schema.toStandardSchemaV1(SendersDomainsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/add-domain',
    sValidator('json', Schema.toStandardSchemaV1(SendersAddDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/check-domain',
    sValidator('json', Schema.toStandardSchemaV1(SendersCheckDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/verify-domain',
    sValidator('json', Schema.toStandardSchemaV1(SendersVerifyDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/info',
    sValidator('json', Schema.toStandardSchemaV1(SendersInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/time-series',
    sValidator('json', Schema.toStandardSchemaV1(SendersTimeSeriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/delete-domain',
    sValidator('json', Schema.toStandardSchemaV1(SendersDeleteDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
