import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
  .post('/inbound/domains', sValidator('json', InboundDomainsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/add-domain', sValidator('json', InboundAddDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/check-domain', sValidator('json', InboundCheckDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/delete-domain', sValidator('json', InboundDeleteDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/routes', sValidator('json', InboundRoutesRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/add-route', sValidator('json', InboundAddRouteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/update-route', sValidator('json', InboundUpdateRouteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/delete-route', sValidator('json', InboundDeleteRouteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/send-raw', sValidator('json', InboundSendRawRequestSchema), (c) => { throw new Error('Not implemented') })
