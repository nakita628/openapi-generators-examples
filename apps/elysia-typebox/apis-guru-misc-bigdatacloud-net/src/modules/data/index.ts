import { Elysia, t } from 'elysia'
import { DataModel } from './model'

export const data = new Elysia()
  .get('/data/ip-geolocation-full', ({ query }) => { throw new Error('Not implemented') }, {
    query: DataModel.ipGeolocationWithConfidenceAreaAndHazardReportApiQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'IP Geolocation with Confidence Area and Hazard Report API',
      description:
        'This API returns additional security hazard report in addition to confidence area and locality information.',
      operationId: 'ipGeolocationWithConfidenceAreaAndHazardReportApi',
    },
  })
  .get('/data/ip-geolocation-with-confidence', ({ query }) => { throw new Error('Not implemented') }, {
    query: DataModel.ipGeolocationWithConfidenceAreaApiQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'IP Geolocation with Confidence Area API',
      description:
        'Returns list of geocoordinates which represents estimated geolocation confidence area.',
      operationId: 'ipGeolocationWithConfidenceAreaApi',
    },
  })
