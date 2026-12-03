import { Hono } from 'hono'
import {
  postInboundDomainsHandler,
  postInboundAddDomainHandler,
  postInboundCheckDomainHandler,
  postInboundDeleteDomainHandler,
  postInboundRoutesHandler,
  postInboundAddRouteHandler,
  postInboundUpdateRouteHandler,
  postInboundDeleteRouteHandler,
  postInboundSendRawHandler,
} from '../routes'

export const inboundHandler = new Hono()
  .post(
    '/inbound/domains',
    postInboundDomainsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inbound/add-domain',
    postInboundAddDomainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inbound/check-domain',
    postInboundCheckDomainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inbound/delete-domain',
    postInboundDeleteDomainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inbound/routes',
    postInboundRoutesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inbound/add-route',
    postInboundAddRouteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inbound/update-route',
    postInboundUpdateRouteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inbound/delete-route',
    postInboundDeleteRouteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inbound/send-raw',
    postInboundSendRawHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
