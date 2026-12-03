import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  InboundAddDomainRequestSchema,
  InboundAddRouteRequestSchema,
  InboundCheckDomainRequestSchema,
  InboundDeleteDomainRequestSchema,
  InboundDeleteRouteRequestSchema,
  InboundDomainsRequestSchema,
  InboundRoutesRequestSchema,
  InboundSendRawRequestSchema,
  InboundUpdateRouteRequestSchema,
} from '../components'

export const inboundHandler = new Hono()
  .post(
    '/inbound/domains',
    sValidator('json', Schema.toStandardSchemaV1(InboundDomainsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/add-domain',
    sValidator('json', Schema.toStandardSchemaV1(InboundAddDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/check-domain',
    sValidator('json', Schema.toStandardSchemaV1(InboundCheckDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/delete-domain',
    sValidator('json', Schema.toStandardSchemaV1(InboundDeleteDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/routes',
    sValidator('json', Schema.toStandardSchemaV1(InboundRoutesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/add-route',
    sValidator('json', Schema.toStandardSchemaV1(InboundAddRouteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/update-route',
    sValidator('json', Schema.toStandardSchemaV1(InboundUpdateRouteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/delete-route',
    sValidator('json', Schema.toStandardSchemaV1(InboundDeleteRouteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound/send-raw',
    sValidator('json', Schema.toStandardSchemaV1(InboundSendRawRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
