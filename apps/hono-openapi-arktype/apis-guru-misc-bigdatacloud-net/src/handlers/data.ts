import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const dataHandler = new Hono()
  .get(
    '/data/ip-geolocation-full',
    describeRoute({
      description:
        'This API returns additional security hazard report in addition to confidence area and locality information.',
      operationId: 'ipGeolocationWithConfidenceAreaAndHazardReportApi',
      responses: { '200': { description: '' } },
      summary: 'IP Geolocation with Confidence Area and Hazard Report API',
    }),
    validator('query', type({ 'ip?': 'string', 'localityLanguage?': 'string', 'key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/ip-geolocation-with-confidence',
    describeRoute({
      description:
        'Returns list of geocoordinates which represents estimated geolocation confidence area.',
      operationId: 'ipGeolocationWithConfidenceAreaApi',
      responses: { '200': { description: '' } },
      summary: 'IP Geolocation with Confidence Area API',
    }),
    validator('query', type({ 'ip?': 'string', 'localityLanguage?': 'string', 'key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
