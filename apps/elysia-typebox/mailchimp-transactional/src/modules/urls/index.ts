import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  ErrorSchema,
  InvalidKeyErrorSchema,
  ServerErrorSchema,
  TrackingDomainSchema,
  UrlCannotDeleteVerifiedErrorSchema,
  UrlInvalidDomainErrorSchema,
  UrlNotFoundErrorSchema,
  UrlsAddTrackingDomainRequestSchema,
  UrlsCheckTrackingDomainRequestSchema,
  UrlsDeleteTrackingDomainRequestSchema,
  UrlsTrackingDomainsRequestSchema,
  UrlsTrackingDomainsResponseSchema,
} from '../../components/schemas'
import { UrlsModel } from './model'

export const urls = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    ServerError: ServerErrorSchema,
    TrackingDomain: TrackingDomainSchema,
    UrlCannotDeleteVerifiedError: UrlCannotDeleteVerifiedErrorSchema,
    UrlInvalidDomainError: UrlInvalidDomainErrorSchema,
    UrlNotFoundError: UrlNotFoundErrorSchema,
    UrlsAddTrackingDomainRequest: UrlsAddTrackingDomainRequestSchema,
    UrlsCheckTrackingDomainRequest: UrlsCheckTrackingDomainRequestSchema,
    UrlsDeleteTrackingDomainRequest: UrlsDeleteTrackingDomainRequestSchema,
    UrlsTrackingDomainsRequest: UrlsTrackingDomainsRequestSchema,
    UrlsTrackingDomainsResponse: UrlsTrackingDomainsResponseSchema,
  })
  .post('/urls/tracking-domains', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UrlsTrackingDomainsRequest',
    response: { 200: 'UrlsTrackingDomainsResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['URLs'],
      summary: 'Get tracking domains',
      description: 'Get the list of tracking domains set up for your account',
      operationId: 'urls/tracking-domains',
    },
  })
  .post('/urls/add-tracking-domain', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UrlsAddTrackingDomainRequest',
    response: {
      200: 'TrackingDomain',
      400: 'UrlInvalidDomainError',
      401: 'InvalidKeyError',
      500: 'ServerError',
    },
    detail: {
      tags: ['URLs'],
      summary: 'Add tracking domain',
      description: 'Add a tracking domain to your account',
      operationId: 'urls/add-tracking-domain',
    },
  })
  .post('/urls/check-tracking-domain', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UrlsCheckTrackingDomainRequest',
    response: {
      200: 'TrackingDomain',
      401: 'InvalidKeyError',
      404: 'UrlNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['URLs'],
      summary: 'Check tracking domain',
      description:
        'Checks the CNAME settings for a tracking domain. The domain must have been added already with the add-tracking-domain call',
      operationId: 'urls/check-tracking-domain',
    },
  })
  .post('/urls/delete-tracking-domain', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UrlsDeleteTrackingDomainRequest',
    response: {
      200: 'TrackingDomain',
      401: 'InvalidKeyError',
      403: 'UrlCannotDeleteVerifiedError',
      404: 'UrlNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['URLs'],
      summary: 'Delete a tracking domain',
      description:
        'Deletes an unverified tracking domain from your account. Valid tracking domains cannot be deleted via API and require login confirmation.',
      operationId: 'urls/delete-tracking-domain',
    },
  })
