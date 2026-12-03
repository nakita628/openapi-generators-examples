import { Hono } from 'hono'
import {
  getV10CompareStationStationNameIndexHandler,
  getV10GetAemetStationStationNamePeriodIndexHandler,
  getV10GetEasyWindEasywindIdIndexHandler,
  getV10GetEventStationsEventIdIndexHandler,
  getV10GetForecastPointsYatchclubidLanguageLanguageHandler,
  getV10GetForecastTimeSeriesLatitudeLongitudeIndexHandler,
  getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexHandler,
  getV10GetSocibWeatherStationStationNamePeriodIndexHandler,
  getV10GetWeatherDisplayStationNameIndexHandler,
  getV10GetWebCamsIndexHandler,
} from '../routes'

export const v10Handler = new Hono()
  .get(
    '/v1.0/compareStation/:stationName/',
    getV10CompareStationStationNameIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1.0/getAemetStation/:stationName/:period/',
    getV10GetAemetStationStationNamePeriodIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1.0/getEasyWind/:easywindId/',
    getV10GetEasyWindEasywindIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1.0/getEventStations/:eventId/',
    getV10GetEventStationsEventIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1.0/getForecastPoints/:yatchclubid/language/:language',
    getV10GetForecastPointsYatchclubidLanguageLanguageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1.0/getForecastTimeSeries/:latitude/:longitude/',
    getV10GetForecastTimeSeriesLatitudeLongitudeIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1.0/getForecastTimeSeriesWrf/:latitude/:longitude/',
    getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1.0/getSocibWeatherStation/:stationName/:period/',
    getV10GetSocibWeatherStationStationNamePeriodIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1.0/getWeatherDisplay/:stationName/',
    getV10GetWeatherDisplayStationNameIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1.0/getWebCams/',
    getV10GetWebCamsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
