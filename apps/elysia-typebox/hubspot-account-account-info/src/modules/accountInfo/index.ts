import { Elysia, t } from 'elysia'
import {
  ApiUsageSchema,
  CollectionResponseApiUsageNoPagingSchema,
  PortalInformationResponseSeptember2026Schema,
} from '../../components/schemas'
import { AccountInfoModel } from './model'

export const accountInfo = new Elysia()
  .model({
    ApiUsage: ApiUsageSchema,
    CollectionResponseApiUsageNoPaging: CollectionResponseApiUsageNoPagingSchema,
    PortalInformationResponseSeptember2026: PortalInformationResponseSeptember2026Schema,
  })
  .get('/account-info/2026-09/api-usage/daily/private-apps', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CollectionResponseApiUsageNoPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve API Usage',
      description:
        'Retrieve the daily API usage for private apps in the account. This endpoint provides insights into the API consumption patterns, helping users monitor and manage their API usage effectively.',
      operationId: 'get-/account-info/2026-09/api-usage/daily/private-apps',
      security: [{ oauth2: ['oauth'] }],
    },
  })
  .get('/account-info/2026-09/details', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PortalInformationResponseSeptember2026', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve details',
      description:
        "Retrieve detailed information about the account associated with the HubSpot portal. This endpoint provides insights into the account type, time zone, currency settings, and data hosting location. It is useful for obtaining a comprehensive overview of the account's configuration and settings.",
      operationId: 'get-/account-info/2026-09/details',
      security: [{ oauth2: ['oauth'] }],
    },
  })
