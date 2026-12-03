import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ForecastTypeSettingPublicResponseSchema, ErrorResponse } from '../components'

export const forecastSettingsHandler = new Hono()
  .get(
    '/forecast-settings/2026-09/forecast-types',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve forecast types',
      description:
        'Returns all forecast types configured for the portal. Forecast types define which properties are used to calculate forecasts. This endpoint is useful for retrieving the different forecast configurations available in your HubSpot account, allowing you to understand how forecasts are generated based on various properties.',
      operationId:
        'get-/forecast-settings/2026-09/forecast-types_/forecast-settings/2026-09-beta/forecast-types',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForecastTypeSettingPublicResponseSchema)),
              example: null,
            },
          },
        },
        '401': { description: 'Unauthorized - missing or invalid authentication', content: {} },
        '403': { description: 'Forbidden - insufficient permissions', content: {} },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.schemas.forecasts.read'] },
        { oauth2: ['crm.objects.forecasts.read'] },
      ],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forecast-settings/2026-09/forecast-types/:forecastTypeId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve a forecast type',
      description:
        'Retrieve a specific forecast type by its ID from the HubSpot account. This endpoint is useful for accessing detailed information about a particular forecast type, which defines the properties used in forecasting calculations.',
      operationId:
        'get-/forecast-settings/2026-09/forecast-types/{forecastTypeId}_/forecast-settings/2026-09-beta/forecast-types/{forecastTypeId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForecastTypeSettingPublicResponseSchema)),
              example: null,
            },
          },
        },
        '401': { description: 'Unauthorized - missing or invalid authentication', content: {} },
        '403': { description: 'Forbidden - insufficient permissions', content: {} },
        '404': { description: 'Forecast type not found', content: {} },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.schemas.forecasts.read'] },
        { oauth2: ['crm.objects.forecasts.read'] },
      ],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forecastTypeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
