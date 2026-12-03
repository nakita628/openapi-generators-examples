import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object(
                  {
                    destination: Type.Optional(
                      Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
                    ),
                    fdcOrderId: Type.Optional(Type.Integer()),
                    firstCheckedDateTime: Type.Optional(Type.String({ format: 'date-time' })),
                    firstTransitEvent: Type.Optional(Type.String({ format: 'date-time' })),
                    lastCheckedDateTime: Type.Optional(Type.String({ format: 'date-time' })),
                    lastUpdatedDateTime: Type.Optional(Type.String({ format: 'date-time' })),
                    origin: Type.Optional(
                      Type.Object(
                        {
                          bbox: Type.Optional(Type.Array(Type.Any())),
                          centerline: Type.Optional(
                            Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometry,
                          ),
                          geometry: Type.Object(
                            {
                              coordinates: Type.Union([
                                Type.Array(
                                  Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometryPropertiesCoordinatesOneOf1,
                                ),
                                Type.Array(Type.Number()),
                              ]),
                              type: Type.Union(
                                [
                                  Type.Literal('Point'),
                                  Type.Literal('LineString'),
                                  Type.Literal('Polygon'),
                                  Type.Literal('MultiPoint'),
                                  Type.Literal('MultiLineString'),
                                  Type.Literal('MultiPolygon'),
                                ],
                                { description: 'the geometry type', examples: ['Point'] },
                              ),
                            },
                            {
                              description: 'GeoJSon geometry',
                              externalDocs: {
                                url: 'http://geojson.org/geojson-spec.html#geometry-objects',
                              },
                            },
                          ),
                          id: Type.Optional(Type.Integer()),
                          properties: Type.Object({ name: Type.Optional(Type.String()) }),
                          title: Type.Optional(Type.String()),
                          type: Type.Literal('Feature', { examples: ['Feature'] }),
                        },
                        {
                          description: 'GeoJSon Feature',
                          externalDocs: { url: 'https://tools.ietf.org/html/rfc7946#section-3.2' },
                        },
                      ),
                    ),
                    status: Type.Optional(Type.String()),
                    statusCategoryCode: Type.Optional(Type.Integer()),
                    statusDateTime: Type.Optional(Type.String({ format: 'date-time' })),
                    statusMessage: Type.Optional(Type.String()),
                    trackedEvents: Type.Optional(
                      Type.Array(
                        Type.Object({
                          eventCategory: Type.Optional(Type.String()),
                          eventCategoryCode: Type.Optional(Type.Integer()),
                          eventDateTime: Type.Optional(Type.String({ format: 'date-time' })),
                          eventLocation: Type.Optional(
                            Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
                          ),
                          eventSource: Type.Optional(
                            Type.Union([Type.Literal('carrier'), Type.Literal('internal')], {
                              examples: ['carrier'],
                            }),
                          ),
                          eventStatus: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    trackingNumber: Type.Optional(
                      Type.Object({
                        barcodeScanValue: Type.Optional(
                          Type.String({
                            description: 'The computer readable alternative to the human readable',
                            deprecated: true,
                          }),
                        ),
                        carrier: Type.Optional(Type.Object({ id: Type.Integer() })),
                        value: Type.Optional(
                          Type.String({
                            description:
                              'The human readable tracking number recipients (consignee) expect',
                          }),
                        ),
                      }),
                    ),
                  },
                  { description: '' },
                ),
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
    toStandardSchemaV1(Type.Object({ trackingNumber: Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
