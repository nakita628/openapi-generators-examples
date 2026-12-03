import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  ErrorSchema,
  InboundAddDomainRequestSchema,
  InboundAddRouteRequestSchema,
  InboundCheckDomainRequestSchema,
  InboundDeleteDomainRequestSchema,
  InboundDeleteRouteRequestSchema,
  InboundDomainSchema,
  InboundDomainNotFoundErrorSchema,
  InboundDomainsRequestSchema,
  InboundDomainsResponseSchema,
  InboundRouteSchema,
  InboundRouteNotFoundErrorSchema,
  InboundRoutesRequestSchema,
  InboundRoutesResponseSchema,
  InboundSendRawRequestSchema,
  InboundSendRawResponseSchema,
  InboundUpdateRouteRequestSchema,
  InvalidKeyErrorSchema,
  ServerErrorSchema,
} from '../../components/schemas'
import { InboundModel } from './model'

export const inbound = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    InboundAddDomainRequest: InboundAddDomainRequestSchema,
    InboundAddRouteRequest: InboundAddRouteRequestSchema,
    InboundCheckDomainRequest: InboundCheckDomainRequestSchema,
    InboundDeleteDomainRequest: InboundDeleteDomainRequestSchema,
    InboundDeleteRouteRequest: InboundDeleteRouteRequestSchema,
    InboundDomain: InboundDomainSchema,
    InboundDomainNotFoundError: InboundDomainNotFoundErrorSchema,
    InboundDomainsRequest: InboundDomainsRequestSchema,
    InboundDomainsResponse: InboundDomainsResponseSchema,
    InboundRoute: InboundRouteSchema,
    InboundRouteNotFoundError: InboundRouteNotFoundErrorSchema,
    InboundRoutesRequest: InboundRoutesRequestSchema,
    InboundRoutesResponse: InboundRoutesResponseSchema,
    InboundSendRawRequest: InboundSendRawRequestSchema,
    InboundSendRawResponse: InboundSendRawResponseSchema,
    InboundUpdateRouteRequest: InboundUpdateRouteRequestSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    ServerError: ServerErrorSchema,
  })
  .post('/inbound/domains', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboundDomainsRequest',
    response: { 200: 'InboundDomainsResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Inbound'],
      summary: 'List inbound domains',
      description: 'List the domains that have been configured for inbound delivery.',
      operationId: 'inbound/domains',
    },
  })
  .post('/inbound/add-domain', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboundAddDomainRequest',
    response: { 200: 'InboundDomain', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Inbound'],
      summary: 'Add inbound domain',
      description: 'Add an inbound domain to your account.',
      operationId: 'inbound/add-domain',
    },
  })
  .post('/inbound/check-domain', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboundCheckDomainRequest',
    response: {
      200: 'InboundDomain',
      401: 'InvalidKeyError',
      404: 'InboundDomainNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Inbound'],
      summary: 'Check domain settings',
      description:
        'Check the MX settings for an inbound domain. The domain must have already been added with the add-domain call.',
      operationId: 'inbound/check-domain',
    },
  })
  .post('/inbound/delete-domain', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboundDeleteDomainRequest',
    response: {
      200: 'InboundDomain',
      401: 'InvalidKeyError',
      404: 'InboundDomainNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Inbound'],
      summary: 'Delete inbound domain',
      description:
        'Delete an inbound domain from the account. All mail will stop routing for this domain immediately.',
      operationId: 'inbound/delete-domain',
    },
  })
  .post('/inbound/routes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboundRoutesRequest',
    response: {
      200: 'InboundRoutesResponse',
      401: 'InvalidKeyError',
      404: 'InboundDomainNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Inbound'],
      summary: 'List mailbox routes',
      description: 'List the mailbox routes defined for an inbound domain.',
      operationId: 'inbound/routes',
    },
  })
  .post('/inbound/add-route', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboundAddRouteRequest',
    response: {
      200: 'InboundRoute',
      401: 'InvalidKeyError',
      404: 'InboundDomainNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Inbound'],
      summary: 'Add mailbox route',
      description: 'Add a new mailbox route to an inbound domain.',
      operationId: 'inbound/add-route',
    },
  })
  .post('/inbound/update-route', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboundUpdateRouteRequest',
    response: {
      200: 'InboundRoute',
      401: 'InvalidKeyError',
      404: 'InboundRouteNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Inbound'],
      summary: 'Update mailbox route',
      description:
        'Update the pattern or webhook of an existing inbound mailbox route. If null is provided for any fields, the values will remain unchanged.',
      operationId: 'inbound/update-route',
    },
  })
  .post('/inbound/delete-route', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboundDeleteRouteRequest',
    response: {
      200: 'InboundRoute',
      401: 'InvalidKeyError',
      404: 'InboundRouteNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Inbound'],
      summary: 'Delete mailbox route',
      description: 'Delete an existing inbound mailbox route.',
      operationId: 'inbound/delete-route',
    },
  })
  .post('/inbound/send-raw', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboundSendRawRequest',
    response: {
      200: 'InboundSendRawResponse',
      401: 'InvalidKeyError',
      404: 'InboundDomainNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Inbound'],
      summary: 'Send mime document',
      description:
        'Take a raw MIME document destined for a domain with inbound domains set up, and send it to the inbound hook exactly as if it had been sent over SMTP.',
      operationId: 'inbound/send-raw',
    },
  })
