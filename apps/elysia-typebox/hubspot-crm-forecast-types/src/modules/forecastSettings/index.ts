import { Elysia, t } from 'elysia'
import {
  ForecastTypeDealSplitPropertiesSchema,
  ForecastTypeSettingPublicResponseSchema,
} from '../../components/schemas'
import { ForecastSettingsModel } from './model'

export const forecastSettings = new Elysia()
  .model({
    ForecastTypeDealSplitProperties: ForecastTypeDealSplitPropertiesSchema,
    ForecastTypeSettingPublicResponse: ForecastTypeSettingPublicResponseSchema,
  })
  .get('/forecast-settings/2026-09/forecast-types', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ForecastTypeSettingPublicResponse',
      401: t.Void(),
      403: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve forecast types',
      description:
        'Returns all forecast types configured for the portal. Forecast types define which properties are used to calculate forecasts. This endpoint is useful for retrieving the different forecast configurations available in your HubSpot account, allowing you to understand how forecasts are generated based on various properties.',
      operationId:
        'get-/forecast-settings/2026-09/forecast-types_/forecast-settings/2026-09-beta/forecast-types',
      security: [
        { oauth2: ['crm.schemas.forecasts.read'] },
        { oauth2: ['crm.objects.forecasts.read'] },
      ],
    },
  })
  .get('/forecast-settings/2026-09/forecast-types/:forecastTypeId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      ForecastSettingsModel.getForecastSettings202609ForecastTypesForecastTypeIdForecastSettings202609BetaForecastTypesForecastTypeIdParams,
    response: {
      200: 'ForecastTypeSettingPublicResponse',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve a forecast type',
      description:
        'Retrieve a specific forecast type by its ID from the HubSpot account. This endpoint is useful for accessing detailed information about a particular forecast type, which defines the properties used in forecasting calculations.',
      operationId:
        'get-/forecast-settings/2026-09/forecast-types/{forecastTypeId}_/forecast-settings/2026-09-beta/forecast-types/{forecastTypeId}',
      security: [
        { oauth2: ['crm.schemas.forecasts.read'] },
        { oauth2: ['crm.objects.forecasts.read'] },
      ],
    },
  })
