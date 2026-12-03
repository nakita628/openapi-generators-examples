import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const trackHandler = new Hono().get(
  '/track',
  describeRoute({
    description:
      'Get uniformed tracking events for any package, this response is carrier independent. Please note, an API Key is required for throttling purposes, please contact your success manager for details.',
    operationId: 'get-track',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'destination?':
                  Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
                'fdcOrderId?': 'number.integer',
                'firstCheckedDateTime?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'firstTransitEvent?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'lastCheckedDateTime?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'lastUpdatedDateTime?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'origin?': type({
                  'bbox?': 'unknown[]',
                  'centerline?':
                    Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometry,
                  geometry: type({
                    coordinates: type(
                      type(
                        Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometryPropertiesCoordinatesOneOf1,
                      ).array(),
                    ).or('number[]'),
                    type: type(
                      "'Point' | 'LineString' | 'Polygon' | 'MultiPoint' | 'MultiLineString' | 'MultiPolygon'",
                    ).describe('the geometry type'),
                  }).describe('GeoJSon geometry'),
                  'id?': 'number.integer',
                  properties: type({ 'name?': 'string' }),
                  'title?': 'string',
                  type: "'Feature'",
                }).describe('GeoJSon Feature'),
                'status?': 'string',
                'statusCategoryCode?': 'number.integer',
                'statusDateTime?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'statusMessage?': 'string',
                'trackedEvents?': type(
                  type({
                    'eventCategory?': 'string',
                    'eventCategoryCode?': 'number.integer',
                    'eventDateTime?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'eventLocation?':
                      Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
                    'eventSource?': "'carrier' | 'internal'",
                    'eventStatus?': 'string',
                  }),
                ).array(),
                'trackingNumber?': type({
                  'barcodeScanValue?': type('string').describe(
                    'The computer readable alternative to the human readable',
                  ),
                  'carrier?': type({ id: 'number.integer' }),
                  'value?': type('string').describe(
                    'The human readable tracking number recipients (consignee) expect',
                  ),
                }),
              }).describe(''),
            ),
          },
        },
        description: 'OK',
      },
      '404': { description: 'Not Found' },
      '429': { description: 'Too Many Requests' },
    },
    summary: 'Tracking',
    tags: ['Tracking'],
  }),
  validator('query', type({ 'trackingNumber?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
