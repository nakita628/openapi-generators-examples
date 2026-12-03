import { Elysia, t } from 'elysia'
import { V10Model } from './model'

export const v10 = new Elysia()
  .get('/v1.0/compareStation/:stationName', ({ params }) => { throw new Error('Not implemented') }, {
    params: V10Model.compareStationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ODWeather'],
      description: 'Get forecast and realtime information for known points<br/>None',
      operationId: 'compareStation',
    },
  })
  .get('/v1.0/getAemetStation/:stationName/:period', ({ params }) => { throw new Error('Not implemented') }, {
    params: V10Model.getAemetStationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ODWeather'],
      description: 'Get data from the aemet stations<br/>None',
      operationId: 'getAemetStation',
    },
  })
  .get('/v1.0/getEasyWind/:easywindId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V10Model.getEasywindParams,
    query: V10Model.getEasywindQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ODWeather'],
      description: 'Get data from the easywind weather stations<br/>None',
      operationId: 'getEasywind',
    },
  })
  .get('/v1.0/getEventStations/:eventId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V10Model.getEventStationsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ODWeather'],
      description: 'Get stations in an event<br/>None',
      operationId: 'getEventStations',
    },
  })
  .get('/v1.0/getForecastPoints/:yatchclubid/language/:language', ({ params }) => { throw new Error('Not implemented') }, {
    params: V10Model.getForecastPointsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ODWeather'],
      description: 'Get forecast points of a yatchclub<br/>None',
      operationId: 'getForecastPoints',
    },
  })
  .get('/v1.0/getForecastTimeSeries/:latitude/:longitude', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V10Model.getForecastTimeSeriesParams,
    query: V10Model.getForecastTimeSeriesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ODWeather'],
      description: 'Get timeseries forecast information<br/>None',
      operationId: 'getForecastTimeSeries',
    },
  })
  .get('/v1.0/getForecastTimeSeriesWrf/:latitude/:longitude', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V10Model.getForecastTimeSeriesWrfParams,
    query: V10Model.getForecastTimeSeriesWrfQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ODWeather'],
      description: 'Get timeseries forecast information<br/>None',
      operationId: 'getForecastTimeSeriesWrf',
    },
  })
  .get('/v1.0/getSocibWeatherStation/:stationName/:period', ({ params }) => { throw new Error('Not implemented') }, {
    params: V10Model.getSocibWeatherStationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ODWeather'],
      description: 'Get data from the socib bahia de palma buoy<br/>None',
      operationId: 'getSocibWeatherStation',
    },
  })
  .get('/v1.0/getWeatherDisplay/:stationName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V10Model.getWeatherDisplayParams,
    query: V10Model.getWeatherDisplayQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ODWeather'],
      description: 'Get data from the weather display software<br/>None',
      operationId: 'getWeatherDisplay',
    },
  })
  .get('/v1.0/getWebCams', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['ODWeather'],
      description: 'Get forecast and realtime information for known points<br/>None',
      operationId: 'getWebCams',
    },
  })
