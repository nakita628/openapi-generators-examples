import { Elysia, t } from 'elysia'
import { VisualcrossingwebservicesModel } from './model'

export const visualcrossingwebservices = new Elysia()
  .get('/VisualCrossingWebServices/rest/services/timeline/:location', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      VisualcrossingwebservicesModel.getVisualCrossingWebServicesRestServicesTimelineByLocationParams,
    query:
      VisualcrossingwebservicesModel.getVisualCrossingWebServicesRestServicesTimelineByLocationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Timeline Weather API (15-day forecast request)'],
      summary: 'Historical and Forecast Weather API',
      description:
        'Seamless access to daily and hourly historical and forecast weather data plus weather alerts, events and current conditions.',
      operationId: 'getVisualCrossingWebServicesRestServicesTimelineByLocation',
    },
  })
  .get(
    '/VisualCrossingWebServices/rest/services/timeline/:location/:startdate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        VisualcrossingwebservicesModel.getVisualCrossingWebServicesRestServicesTimelineByLocationByStartdateParams,
      query:
        VisualcrossingwebservicesModel.getVisualCrossingWebServicesRestServicesTimelineByLocationByStartdateQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Timeline Weather API (single date request)'],
        summary: 'Historical and Forecast Weather API',
        description:
          'Seamless access to daily and hourly historical and forecast weather data plus weather alerts, events and current conditions.',
        operationId: 'getVisualCrossingWebServicesRestServicesTimelineByLocationByStartdate',
      },
    },
  )
  .get(
    '/VisualCrossingWebServices/rest/services/timeline/:location/:startdate/:enddate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        VisualcrossingwebservicesModel.getVisualCrossingWebServicesRestServicesTimelineByLocationByStartdateByEnddateParams,
      query:
        VisualcrossingwebservicesModel.getVisualCrossingWebServicesRestServicesTimelineByLocationByStartdateByEnddateQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Timeline Weather API (date range request)'],
        summary: 'Historical and Forecast Weather API',
        description:
          'Seamless access to daily and hourly historical and forecast weather data plus weather alerts, events and current conditions.',
        operationId:
          'getVisualCrossingWebServicesRestServicesTimelineByLocationByStartdateByEnddate',
      },
    },
  )
  .get('/VisualCrossingWebServices/rest/services/weatherdata/forecast', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      VisualcrossingwebservicesModel.getVisualCrossingWebServicesRestServicesWeatherdataForecastQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Weather Forecast'],
      summary: 'Weather Forecast API',
      description:
        'Provides access to weather forecast information. The forecast is available for up to 15 days at the hourly, 12 hour and daily summary level.',
      operationId: 'getVisualCrossingWebServicesRestServicesWeatherdataForecast',
    },
  })
  .get('/VisualCrossingWebServices/rest/services/weatherdata/history', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      VisualcrossingwebservicesModel.getVisualCrossingWebServicesRestServicesWeatherdataHistoryQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Historical Weather'],
      summary: 'Retrieves hourly or daily historical weather records.',
      description:
        'The weather history data is suitable for retrieving hourly or daily historical weather records.',
      operationId: 'getVisualCrossingWebServicesRestServicesWeatherdataHistory',
    },
  })
