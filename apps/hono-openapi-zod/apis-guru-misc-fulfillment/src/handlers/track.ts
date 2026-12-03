import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z
                .object({
                  destination: z
                    .lazy(
                      () => Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
                    )
                    .exactOptional(),
                  fdcOrderId: z.int().exactOptional(),
                  firstCheckedDateTime: z.iso.datetime({ offset: true }).exactOptional(),
                  firstTransitEvent: z.iso.datetime({ offset: true }).exactOptional(),
                  lastCheckedDateTime: z.iso.datetime({ offset: true }).exactOptional(),
                  lastUpdatedDateTime: z.iso.datetime({ offset: true }).exactOptional(),
                  origin: z
                    .object({
                      bbox: z.array(z.any()).exactOptional(),
                      centerline: z
                        .lazy(
                          () =>
                            Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometry,
                        )
                        .exactOptional(),
                      geometry: z
                        .object({
                          coordinates: z.xor([
                            z.array(
                              z.lazy(
                                () =>
                                  Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometryPropertiesCoordinatesOneOf1,
                              ),
                            ),
                            z.array(z.number()),
                          ]),
                          type: z
                            .enum([
                              'Point',
                              'LineString',
                              'Polygon',
                              'MultiPoint',
                              'MultiLineString',
                              'MultiPolygon',
                            ])
                            .meta({ description: 'the geometry type', examples: ['Point'] }),
                        })
                        .meta({
                          description: 'GeoJSon geometry',
                          externalDocs: {
                            url: 'http://geojson.org/geojson-spec.html#geometry-objects',
                          },
                        }),
                      id: z.int().exactOptional(),
                      properties: z.object({ name: z.string().exactOptional() }),
                      title: z.string().exactOptional(),
                      type: z.literal('Feature').meta({ examples: ['Feature'] }),
                    })
                    .meta({
                      description: 'GeoJSon Feature',
                      externalDocs: { url: 'https://tools.ietf.org/html/rfc7946#section-3.2' },
                    })
                    .exactOptional(),
                  status: z.string().exactOptional(),
                  statusCategoryCode: z.int().exactOptional(),
                  statusDateTime: z.iso.datetime({ offset: true }).exactOptional(),
                  statusMessage: z.string().exactOptional(),
                  trackedEvents: z
                    .array(
                      z.object({
                        eventCategory: z.string().exactOptional(),
                        eventCategoryCode: z.int().exactOptional(),
                        eventDateTime: z.iso.datetime({ offset: true }).exactOptional(),
                        eventLocation: z
                          .lazy(
                            () =>
                              Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
                          )
                          .exactOptional(),
                        eventSource: z
                          .enum(['carrier', 'internal'])
                          .meta({ examples: ['carrier'] })
                          .exactOptional(),
                        eventStatus: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  trackingNumber: z
                    .object({
                      barcodeScanValue: z
                        .string()
                        .meta({
                          description: 'The computer readable alternative to the human readable',
                          deprecated: true,
                        })
                        .exactOptional(),
                      carrier: z.object({ id: z.int() }).exactOptional(),
                      value: z
                        .string()
                        .meta({
                          description:
                            'The human readable tracking number recipients (consignee) expect',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                })
                .meta({ description: '' }),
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
  validator('query', z.object({ trackingNumber: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
