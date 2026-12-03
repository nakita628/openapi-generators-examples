import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CollectionResponseApiUsageNoPagingSchema,
  PortalInformationResponseSeptember2026Schema,
  ErrorResponse,
} from '../components'

export const accountInfoHandler = new Hono()
  .get(
    '/account-info/2026-09/api-usage/daily/private-apps',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve API Usage',
      description:
        'Retrieve the daily API usage for private apps in the account. This endpoint provides insights into the API consumption patterns, helping users monitor and manage their API usage effectively.',
      operationId: 'get-/account-info/2026-09/api-usage/daily/private-apps',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CollectionResponseApiUsageNoPagingSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['oauth'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account-info/2026-09/details',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve details',
      description:
        "Retrieve detailed information about the account associated with the HubSpot portal. This endpoint provides insights into the account type, time zone, currency settings, and data hosting location. It is useful for obtaining a comprehensive overview of the account's configuration and settings.",
      operationId: 'get-/account-info/2026-09/details',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PortalInformationResponseSeptember2026Schema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['oauth'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
