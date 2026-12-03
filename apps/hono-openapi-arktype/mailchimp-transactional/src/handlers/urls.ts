import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  UrlsAddTrackingDomainRequestSchema,
  UrlsCheckTrackingDomainRequestSchema,
  UrlsDeleteTrackingDomainRequestSchema,
  TrackingDomainSchema,
  UrlsTrackingDomainsRequestSchema,
  UrlsTrackingDomainsResponseSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
  UrlCannotDeleteVerifiedResponse,
  UrlInvalidDomainResponse,
  UrlNotFoundResponse,
} from '../components'

export const urlsHandler = new Hono()
  .post(
    '/urls/tracking-domains',
    describeRoute({
      tags: ['URLs'],
      summary: 'Get tracking domains',
      description: 'Get the list of tracking domains set up for your account',
      operationId: 'urls/tracking-domains',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UrlsTrackingDomainsResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', UrlsTrackingDomainsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/urls/add-tracking-domain',
    describeRoute({
      tags: ['URLs'],
      summary: 'Add tracking domain',
      description: 'Add a tracking domain to your account',
      operationId: 'urls/add-tracking-domain',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TrackingDomainSchema) } },
        },
        '400': UrlInvalidDomainResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', UrlsAddTrackingDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/urls/check-tracking-domain',
    describeRoute({
      tags: ['URLs'],
      summary: 'Check tracking domain',
      description:
        'Checks the CNAME settings for a tracking domain. The domain must have been added already with the add-tracking-domain call',
      operationId: 'urls/check-tracking-domain',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TrackingDomainSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': UrlNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', UrlsCheckTrackingDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/urls/delete-tracking-domain',
    describeRoute({
      tags: ['URLs'],
      summary: 'Delete a tracking domain',
      description:
        'Deletes an unverified tracking domain from your account. Valid tracking domains cannot be deleted via API and require login confirmation.',
      operationId: 'urls/delete-tracking-domain',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TrackingDomainSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': UrlCannotDeleteVerifiedResponse,
        '404': UrlNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', UrlsDeleteTrackingDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
