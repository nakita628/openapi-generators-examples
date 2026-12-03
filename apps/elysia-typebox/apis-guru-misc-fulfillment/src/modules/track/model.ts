import { t, type UnwrapSchema } from 'elysia'

export const TrackModel = {
  getTrackQuery: t.Object({ trackingNumber: t.Optional(t.String()) }),
  getTrackResponse200: t.Object(
    {
      destination: t.Optional(t.Unknown()),
      fdcOrderId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      firstCheckedDateTime: t.Optional(t.Date()),
      firstTransitEvent: t.Optional(t.Date()),
      lastCheckedDateTime: t.Optional(t.Date()),
      lastUpdatedDateTime: t.Optional(t.Date()),
      origin: t.Optional(
        t.Object(
          {
            bbox: t.Optional(t.Array(t.Unknown())),
            centerline: t.Optional(t.Unknown()),
            geometry: t.Object(
              {
                coordinates: t.Union([
                  t.Array(t.Unknown()),
                  t.Array(t.Number(), { title: 'Coordinates.v1' }),
                ]),
                type: t.UnionEnum(
                  [
                    'Point',
                    'LineString',
                    'Polygon',
                    'MultiPoint',
                    'MultiLineString',
                    'MultiPolygon',
                  ],
                  { example: 'Point', description: 'the geometry type', default: undefined },
                ),
              },
              {
                externalDocs: { url: 'http://geojson.org/geojson-spec.html#geometry-objects' },
                title: 'Geometry',
                description: 'GeoJSon geometry',
              },
            ),
            id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            properties: t.Object({ name: t.Optional(t.String()) }),
            title: t.Optional(t.String()),
            type: t.Literal('Feature', { example: 'Feature' }),
          },
          {
            externalDocs: { url: 'https://tools.ietf.org/html/rfc7946#section-3.2' },
            title: 'Feature',
            description: 'GeoJSon Feature',
          },
        ),
      ),
      status: t.Optional(t.String()),
      statusCategoryCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      statusDateTime: t.Optional(t.Date()),
      statusMessage: t.Optional(t.String()),
      trackedEvents: t.Optional(
        t.Array(
          t.Object(
            {
              eventCategory: t.Optional(t.String()),
              eventCategoryCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              eventDateTime: t.Optional(t.Date()),
              eventLocation: t.Optional(t.Unknown()),
              eventSource: t.Optional(
                t.UnionEnum(['carrier', 'internal'], { example: 'carrier', default: undefined }),
              ),
              eventStatus: t.Optional(t.String()),
            },
            { title: 'TrackingEvent.v2' },
          ),
        ),
      ),
      trackingNumber: t.Optional(
        t.Object(
          {
            barcodeScanValue: t.Optional(
              t.String({
                description: 'The computer readable alternative to the human readable',
                deprecated: true,
              }),
            ),
            carrier: t.Optional(
              t.Object(
                { id: t.Integer({ maximum: 9007199254740991 }) },
                { title: 'CarrierSimple.v2' },
              ),
            ),
            value: t.Optional(
              t.String({
                description: 'The human readable tracking number recipients (consignee) expect',
              }),
            ),
          },
          { title: 'TrackingNumber.v2' },
        ),
      ),
    },
    { title: 'trackingResponse', description: '' },
  ),
} as const

export type TrackModel = { [k in keyof typeof TrackModel]: UnwrapSchema<(typeof TrackModel)[k]> }
