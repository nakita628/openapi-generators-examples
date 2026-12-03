import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  DmarcDetailSchema,
  ErrorSchema,
  InvalidKeyErrorSchema,
  SenderSchema,
  SenderCannotDeleteVerifiedErrorSchema,
  SenderDomainNotFoundErrorSchema,
  SenderNotFoundErrorSchema,
  SendersAddDomainRequestSchema,
  SendersCheckDomainRequestSchema,
  SendersDeleteDomainRequestSchema,
  SendersDomainsRequestSchema,
  SendersDomainsResponseSchema,
  SendersHourStatSchema,
  SendersInfoRequestSchema,
  SendersInfoResponseSchema,
  SendersListRequestSchema,
  SendersListResponseSchema,
  SendersSenderDomainSchema,
  SendersTimeSeriesRequestSchema,
  SendersTimeSeriesResponseSchema,
  SendersVerifyDomainRequestSchema,
  SendersVerifyDomainResponseSchema,
  ServerErrorSchema,
  StatsWindowSchema,
  VerificationDetailSchema,
} from '../../components/schemas'
import { SendersModel } from './model'

export const senders = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    DmarcDetail: DmarcDetailSchema,
    Error: ErrorSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    Sender: SenderSchema,
    SenderCannotDeleteVerifiedError: SenderCannotDeleteVerifiedErrorSchema,
    SenderDomainNotFoundError: SenderDomainNotFoundErrorSchema,
    SenderNotFoundError: SenderNotFoundErrorSchema,
    SendersAddDomainRequest: SendersAddDomainRequestSchema,
    SendersCheckDomainRequest: SendersCheckDomainRequestSchema,
    SendersDeleteDomainRequest: SendersDeleteDomainRequestSchema,
    SendersDomainsRequest: SendersDomainsRequestSchema,
    SendersDomainsResponse: SendersDomainsResponseSchema,
    SendersHourStat: SendersHourStatSchema,
    SendersInfoRequest: SendersInfoRequestSchema,
    SendersInfoResponse: SendersInfoResponseSchema,
    SendersListRequest: SendersListRequestSchema,
    SendersListResponse: SendersListResponseSchema,
    SendersSenderDomain: SendersSenderDomainSchema,
    SendersTimeSeriesRequest: SendersTimeSeriesRequestSchema,
    SendersTimeSeriesResponse: SendersTimeSeriesResponseSchema,
    SendersVerifyDomainRequest: SendersVerifyDomainRequestSchema,
    SendersVerifyDomainResponse: SendersVerifyDomainResponseSchema,
    ServerError: ServerErrorSchema,
    StatsWindow: StatsWindowSchema,
    VerificationDetail: VerificationDetailSchema,
  })
  .post('/senders/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendersListRequest',
    response: { 200: 'SendersListResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Senders'],
      summary: 'List senders used by this account',
      description: 'Return the senders that have tried to use this account.',
      operationId: 'senders/list',
    },
  })
  .post('/senders/domains', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendersDomainsRequest',
    response: { 200: 'SendersDomainsResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Senders'],
      summary: 'List sender domains',
      description: 'Returns the sender domains that have been added to this account.',
      operationId: 'senders/domains',
    },
  })
  .post('/senders/add-domain', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendersAddDomainRequest',
    response: { 200: 'SendersSenderDomain', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Senders'],
      summary: 'Add a sender domain',
      description:
        'Adds a sender domain to your account. Sender domains are added automatically as you send, but you can add them ahead of time.',
      operationId: 'senders/add-domain',
    },
  })
  .post('/senders/check-domain', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendersCheckDomainRequest',
    response: { 200: 'SendersSenderDomain', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Senders'],
      summary: 'Check domain SPF and DKIM',
      description:
        "Checks the SPF and DKIM settings for a domain. If it isn't already added to your account, it will be added automatically.",
      operationId: 'senders/check-domain',
    },
  })
  .post('/senders/verify-domain', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendersVerifyDomainRequest',
    response: { 200: 'SendersVerifyDomainResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Senders'],
      summary: 'Verify a sender domain by email',
      description: 'Sends a verification email in order to verify ownership of a domain.',
      operationId: 'senders/verify-domain',
    },
  })
  .post('/senders/info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendersInfoRequest',
    response: {
      200: 'SendersInfoResponse',
      401: 'InvalidKeyError',
      404: 'SenderNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Senders'],
      summary: 'Get detailed information for a sender',
      description:
        'Return more detailed information about a single sender, including aggregates of recent stats.',
      operationId: 'senders/info',
    },
  })
  .post('/senders/time-series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendersTimeSeriesRequest',
    response: {
      200: 'SendersTimeSeriesResponse',
      401: 'InvalidKeyError',
      404: 'SenderNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Senders'],
      summary: 'Get hourly stats for a sender',
      description: 'Return the recent history (hourly stats for the last 30 days) for a sender.',
      operationId: 'senders/time-series',
    },
  })
  .post('/senders/delete-domain', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendersDeleteDomainRequest',
    response: {
      200: 'SendersSenderDomain',
      401: 'InvalidKeyError',
      403: 'SenderCannotDeleteVerifiedError',
      404: 'SenderDomainNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Senders'],
      summary: 'Delete a sender domain',
      description:
        'Deletes an unverified sender domain from your account. Verified domains cannot be deleted via API and require login confirmation.',
      operationId: 'senders/delete-domain',
    },
  })
