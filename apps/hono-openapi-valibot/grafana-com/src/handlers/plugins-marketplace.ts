import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorConflictSchema,
  ErrorServiceUnavailableSchema,
  MarketplaceLicenseRenewalResponseSchema,
  RenewMarketplaceLicenseRequestSchema,
} from '../components'

export const pluginsMarketplaceHandler = new Hono().post(
  '/plugins-marketplace/licenses/renew',
  describeRoute({
    operationId: 'renewMarketplaceLicense',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(MarketplaceLicenseRenewalResponseSchema) },
        },
        description: 'OK',
      },
      '404': { description: 'Marketplace license token not found.' },
      '409': {
        content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
        description: 'Invalid arguments: wrong or missing parameters',
      },
      '503': {
        content: { 'application/json': { schema: resolver(ErrorServiceUnavailableSchema) } },
        description: 'Service is currently unavailable',
      },
    },
    security: [],
    summary: 'Renew a marketplace license token.',
    tags: ['plugins-marketplace'],
  }),
  validator('header', v.object({ 'x-request-id': v.string() })),
  validator('json', RenewMarketplaceLicenseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
