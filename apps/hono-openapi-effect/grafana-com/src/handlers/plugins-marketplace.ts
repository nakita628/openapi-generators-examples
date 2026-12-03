import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MarketplaceLicenseRenewalResponseSchema)),
          },
        },
        description: 'OK',
      },
      '404': { description: 'Marketplace license token not found.' },
      '409': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)) },
        },
        description: 'Invalid arguments: wrong or missing parameters',
      },
      '503': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorServiceUnavailableSchema)),
          },
        },
        description: 'Service is currently unavailable',
      },
    },
    security: [],
    summary: 'Renew a marketplace license token.',
    tags: ['plugins-marketplace'],
  }),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String }))),
  validator('json', Schema.toStandardSchemaV1(RenewMarketplaceLicenseRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
