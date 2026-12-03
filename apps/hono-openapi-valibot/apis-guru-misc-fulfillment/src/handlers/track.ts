import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.pipe(
                v.partial(
                  v.object({
                    destination: v.lazy(
                      () => Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
                    ),
                    fdcOrderId: v.pipe(v.number(), v.integer()),
                    firstCheckedDateTime: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    firstTransitEvent: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    lastCheckedDateTime: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    lastUpdatedDateTime: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    origin: v.pipe(
                      v.object({
                        bbox: v.optional(v.array(v.any())),
                        centerline: v.optional(
                          v.lazy(
                            () =>
                              Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometry,
                          ),
                        ),
                        geometry: v.pipe(
                          v.object({
                            coordinates: v.union([
                              v.array(
                                v.lazy(
                                  () =>
                                    Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometryPropertiesCoordinatesOneOf1,
                                ),
                              ),
                              v.array(v.number()),
                            ]),
                            type: v.pipe(
                              v.picklist([
                                'Point',
                                'LineString',
                                'Polygon',
                                'MultiPoint',
                                'MultiLineString',
                                'MultiPolygon',
                              ]),
                              v.description('the geometry type'),
                              v.metadata({ examples: ['Point'] }),
                            ),
                          }),
                          v.description('GeoJSon geometry'),
                          v.metadata({
                            externalDocs: {
                              url: 'http://geojson.org/geojson-spec.html#geometry-objects',
                            },
                          }),
                        ),
                        id: v.optional(v.pipe(v.number(), v.integer())),
                        properties: v.partial(v.object({ name: v.string() })),
                        title: v.optional(v.string()),
                        type: v.pipe(v.literal('Feature'), v.metadata({ examples: ['Feature'] })),
                      }),
                      v.description('GeoJSon Feature'),
                      v.metadata({
                        externalDocs: { url: 'https://tools.ietf.org/html/rfc7946#section-3.2' },
                      }),
                    ),
                    status: v.string(),
                    statusCategoryCode: v.pipe(v.number(), v.integer()),
                    statusDateTime: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    statusMessage: v.string(),
                    trackedEvents: v.array(
                      v.partial(
                        v.object({
                          eventCategory: v.string(),
                          eventCategoryCode: v.pipe(v.number(), v.integer()),
                          eventDateTime: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          eventLocation: v.lazy(
                            () =>
                              Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
                          ),
                          eventSource: v.pipe(
                            v.picklist(['carrier', 'internal']),
                            v.metadata({ examples: ['carrier'] }),
                          ),
                          eventStatus: v.string(),
                        }),
                      ),
                    ),
                    trackingNumber: v.partial(
                      v.object({
                        barcodeScanValue: v.pipe(
                          v.string(),
                          v.description('The computer readable alternative to the human readable'),
                          v.metadata({ deprecated: true }),
                        ),
                        carrier: v.object({ id: v.pipe(v.number(), v.integer()) }),
                        value: v.pipe(
                          v.string(),
                          v.description(
                            'The human readable tracking number recipients (consignee) expect',
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
                v.description(''),
              ),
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
  validator('query', v.partial(v.object({ trackingNumber: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
