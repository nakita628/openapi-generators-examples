import { Elysia, t } from 'elysia'
import {
  ErrorConflictSchema,
  ErrorServiceUnavailableSchema,
  MarketplaceLicenseRenewalResponseSchema,
  RenewMarketplaceLicenseRequestSchema,
} from '../../components/schemas'
import { PluginsMarketplaceModel } from './model'

export const pluginsMarketplace = new Elysia()
  .model({
    ErrorConflict: ErrorConflictSchema,
    ErrorServiceUnavailable: ErrorServiceUnavailableSchema,
    MarketplaceLicenseRenewalResponse: MarketplaceLicenseRenewalResponseSchema,
    RenewMarketplaceLicenseRequest: RenewMarketplaceLicenseRequestSchema,
  })
  .post('/plugins-marketplace/licenses/renew', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PluginsMarketplaceModel.renewMarketplaceLicenseHeaders,
    body: 'RenewMarketplaceLicenseRequest',
    response: {
      200: 'MarketplaceLicenseRenewalResponse',
      404: t.Void(),
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: {
      tags: ['plugins-marketplace'],
      summary: 'Renew a marketplace license token.',
      operationId: 'renewMarketplaceLicense',
    },
  })
