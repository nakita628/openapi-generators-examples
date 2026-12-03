import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['193.114.112.122'] }),
          ),
          localityLanguage: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
          ),
          key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{API KEY}}'] })),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['193.114.112.122'] }),
          ),
          localityLanguage: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
          ),
          key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{API KEY}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
