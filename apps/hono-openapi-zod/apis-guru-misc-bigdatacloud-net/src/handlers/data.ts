import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    validator(
      'query',
      z.object({
        ip: z
          .string()
          .meta({ examples: ['193.114.112.122'] })
          .exactOptional(),
        localityLanguage: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        key: z
          .string()
          .meta({ examples: ['{{API KEY}}'] })
          .exactOptional(),
      }),
    ),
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
    validator(
      'query',
      z.object({
        ip: z
          .string()
          .meta({ examples: ['193.114.112.122'] })
          .exactOptional(),
        localityLanguage: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        key: z
          .string()
          .meta({ examples: ['{{API KEY}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
