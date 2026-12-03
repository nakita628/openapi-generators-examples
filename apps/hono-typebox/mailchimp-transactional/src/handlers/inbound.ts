import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
  .post('/inbound/domains', tbValidator('json', InboundDomainsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/add-domain', tbValidator('json', InboundAddDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/check-domain', tbValidator('json', InboundCheckDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/delete-domain', tbValidator('json', InboundDeleteDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/routes', tbValidator('json', InboundRoutesRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/add-route', tbValidator('json', InboundAddRouteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/update-route', tbValidator('json', InboundUpdateRouteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/delete-route', tbValidator('json', InboundDeleteRouteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/inbound/send-raw', tbValidator('json', InboundSendRawRequestSchema), (c) => { throw new Error('Not implemented') })
