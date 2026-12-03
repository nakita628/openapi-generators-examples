import { Elysia, t } from 'elysia'
import {
  AddDomainRequestSchema,
  CheckDomainVerifySchema,
  DomainResponseSchema,
  ErrorResponseSchema,
  GetAllDomainsResponseSchema,
} from '../../components/schemas'
import { DomainsModel } from './model'

export const domains = new Elysia()
  .model({
    AddDomainRequest: AddDomainRequestSchema,
    CheckDomainVerify: CheckDomainVerifySchema,
    DomainResponse: DomainResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    GetAllDomainsResponse: GetAllDomainsResponseSchema,
  })
  .get('/domains', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'GetAllDomainsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      405: 'ErrorResponse',
    },
    detail: {
      tags: ['domains'],
      summary: 'Get all domains you have access to',
      operationId: 'getAllDomains',
    },
  })
  .post('/domains', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AddDomainRequest',
    response: {
      200: 'DomainResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      405: 'ErrorResponse',
    },
    detail: { tags: ['domains'], summary: 'Claim a new Domain', operationId: 'addDomain' },
  })
  .get('/domains/verify/:domain', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.getDomainVerifyParams,
    response: {
      200: 'DomainResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      405: 'ErrorResponse',
    },
    detail: {
      tags: ['domains'],
      summary: 'Get domain verification',
      operationId: 'getDomainVerify',
    },
  })
  .post('/domains/verify/:domain', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.CheckDomainVerifyParams,
    response: {
      200: 'CheckDomainVerify',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      405: 'ErrorResponse',
    },
    detail: { tags: ['domains'], summary: 'Check a new Domain', operationId: 'CheckDomainVerify' },
  })
  .delete('/domains/:domain', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.removeDomainVerifyParams,
    response: { 200: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse', 405: 'ErrorResponse' },
    detail: { tags: ['domains'], summary: 'Remove a domain', operationId: 'removeDomainVerify' },
  })
