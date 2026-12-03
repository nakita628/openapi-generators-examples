import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  destination: Schema.optionalKey(
                    Schema.suspend(
                      () => Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
                    ),
                  ),
                  fdcOrderId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  firstCheckedDateTime: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  firstTransitEvent: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  lastCheckedDateTime: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  lastUpdatedDateTime: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  origin: Schema.optionalKey(
                    Schema.Struct({
                      bbox: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                      centerline: Schema.optionalKey(
                        Schema.suspend(
                          () =>
                            Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometry,
                        ),
                      ),
                      geometry: Schema.Struct({
                        coordinates: Schema.Union([
                          Schema.Array(
                            Schema.suspend(
                              () =>
                                Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometryPropertiesCoordinatesOneOf1,
                            ),
                          ),
                          Schema.Array(Schema.Number),
                        ]),
                        type: Schema.Literals([
                          'Point',
                          'LineString',
                          'Polygon',
                          'MultiPoint',
                          'MultiLineString',
                          'MultiPolygon',
                        ]).annotate({
                          description: 'the geometry type',
                          jsonSchemaExamples: ['Point'],
                        }),
                      }).annotate({
                        description: 'GeoJSon geometry',
                        jsonSchemaExternalDocs: {
                          url: 'http://geojson.org/geojson-spec.html#geometry-objects',
                        },
                      }),
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      properties: Schema.Struct({ name: Schema.optionalKey(Schema.String) }),
                      title: Schema.optionalKey(Schema.String),
                      type: Schema.Literal('Feature').annotate({ jsonSchemaExamples: ['Feature'] }),
                    }).annotate({
                      description: 'GeoJSon Feature',
                      jsonSchemaExternalDocs: {
                        url: 'https://tools.ietf.org/html/rfc7946#section-3.2',
                      },
                    }),
                  ),
                  status: Schema.optionalKey(Schema.String),
                  statusCategoryCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  statusDateTime: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  statusMessage: Schema.optionalKey(Schema.String),
                  trackedEvents: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        eventCategory: Schema.optionalKey(Schema.String),
                        eventCategoryCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        eventDateTime: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        eventLocation: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
                          ),
                        ),
                        eventSource: Schema.optionalKey(
                          Schema.Literals(['carrier', 'internal']).annotate({
                            jsonSchemaExamples: ['carrier'],
                          }),
                        ),
                        eventStatus: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  trackingNumber: Schema.optionalKey(
                    Schema.Struct({
                      barcodeScanValue: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The computer readable alternative to the human readable',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      carrier: Schema.optionalKey(
                        Schema.Struct({ id: Schema.Number.check(Schema.isInt()) }),
                      ),
                      value: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The human readable tracking number recipients (consignee) expect',
                        }),
                      ),
                    }),
                  ),
                }).annotate({ description: '' }),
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
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ trackingNumber: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
