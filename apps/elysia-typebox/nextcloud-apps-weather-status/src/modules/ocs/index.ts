import { Elysia } from 'elysia'
import {
  ForecastSchema,
  LocationSchema,
  LocationWithModeSchema,
  LocationWithSuccessSchema,
  ModeSchema,
  OCSMetaSchema,
  SuccessSchema,
} from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({
    Forecast: ForecastSchema,
    Location: LocationSchema,
    LocationWithMode: LocationWithModeSchema,
    LocationWithSuccess: LocationWithSuccessSchema,
    Mode: ModeSchema,
    OCSMeta: OCSMetaSchema,
    Success: SuccessSchema,
  })
  .put('/ocs/v2.php/apps/weather_status/api/v1/mode', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.weatherStatusSetModeHeaders,
    body: OcsModel.weatherStatusSetModeBody,
    response: {
      200: OcsModel.weatherStatusSetModeResponse200,
      401: OcsModel.weatherStatusSetModeResponse401,
    },
    detail: {
      tags: ['weather_status'],
      summary:
        'Change the weather status mode. There are currently 2 modes: - ask the browser - use the user defined address',
      operationId: 'weather_status-set-mode',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/weather_status/api/v1/use-personal', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.weatherStatusUsePersonalAddressHeaders,
    response: {
      200: OcsModel.weatherStatusUsePersonalAddressResponse200,
      401: OcsModel.weatherStatusUsePersonalAddressResponse401,
    },
    detail: {
      tags: ['weather_status'],
      summary: 'Try to use the address set in user personal settings as weather location',
      operationId: 'weather_status-use-personal-address',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/weather_status/api/v1/location', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.weatherStatusGetLocationHeaders,
    response: {
      200: OcsModel.weatherStatusGetLocationResponse200,
      401: OcsModel.weatherStatusGetLocationResponse401,
    },
    detail: {
      tags: ['weather_status'],
      summary: 'Get stored user location',
      operationId: 'weather_status-get-location',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/weather_status/api/v1/location', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.weatherStatusSetLocationHeaders,
    body: OcsModel.weatherStatusSetLocationBody,
    response: {
      200: OcsModel.weatherStatusSetLocationResponse200,
      401: OcsModel.weatherStatusSetLocationResponse401,
    },
    detail: {
      tags: ['weather_status'],
      summary:
        'Set address and resolve it to get coordinates or directly set coordinates and get address with reverse geocoding',
      operationId: 'weather_status-set-location',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/weather_status/api/v1/forecast', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.weatherStatusGetForecastHeaders,
    response: {
      200: OcsModel.weatherStatusGetForecastResponse200,
      401: OcsModel.weatherStatusGetForecastResponse401,
      404: OcsModel.weatherStatusGetForecastResponse404,
    },
    detail: {
      tags: ['weather_status'],
      summary: 'Get forecast for current location',
      operationId: 'weather_status-get-forecast',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/weather_status/api/v1/favorites', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.weatherStatusGetFavoritesHeaders,
    response: {
      200: OcsModel.weatherStatusGetFavoritesResponse200,
      401: OcsModel.weatherStatusGetFavoritesResponse401,
    },
    detail: {
      tags: ['weather_status'],
      summary: 'Get favorites list',
      operationId: 'weather_status-get-favorites',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/weather_status/api/v1/favorites', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.weatherStatusSetFavoritesHeaders,
    body: OcsModel.weatherStatusSetFavoritesBody,
    response: {
      200: OcsModel.weatherStatusSetFavoritesResponse200,
      401: OcsModel.weatherStatusSetFavoritesResponse401,
    },
    detail: {
      tags: ['weather_status'],
      summary: 'Set favorites list',
      operationId: 'weather_status-set-favorites',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
