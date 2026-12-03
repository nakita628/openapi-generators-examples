import { Hono } from 'hono'
import {
  putOcsV2PhpAppsWeatherStatusApiV1ModeHandler,
  putOcsV2PhpAppsWeatherStatusApiV1UsePersonalHandler,
  getOcsV2PhpAppsWeatherStatusApiV1LocationHandler,
  putOcsV2PhpAppsWeatherStatusApiV1LocationHandler,
  getOcsV2PhpAppsWeatherStatusApiV1ForecastHandler,
  getOcsV2PhpAppsWeatherStatusApiV1FavoritesHandler,
  putOcsV2PhpAppsWeatherStatusApiV1FavoritesHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .put(
    '/ocs/v2.php/apps/weather_status/api/v1/mode',
    putOcsV2PhpAppsWeatherStatusApiV1ModeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/weather_status/api/v1/use-personal',
    putOcsV2PhpAppsWeatherStatusApiV1UsePersonalHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/weather_status/api/v1/location',
    getOcsV2PhpAppsWeatherStatusApiV1LocationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/weather_status/api/v1/location',
    putOcsV2PhpAppsWeatherStatusApiV1LocationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/weather_status/api/v1/forecast',
    getOcsV2PhpAppsWeatherStatusApiV1ForecastHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/weather_status/api/v1/favorites',
    getOcsV2PhpAppsWeatherStatusApiV1FavoritesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/weather_status/api/v1/favorites',
    putOcsV2PhpAppsWeatherStatusApiV1FavoritesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
