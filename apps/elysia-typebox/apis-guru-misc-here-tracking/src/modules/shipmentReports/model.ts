import { t, type UnwrapSchema } from 'elysia'

export const ShipmentReportsModel = {
  postShipmentReportsV4Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  postShipmentReportsV4Headers: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postShipmentReportsV4Body: t.Object(
    {
      endedAfter: t.Optional(
        t.Date({
          description:
            'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
        }),
      ),
      endedBefore: t.Optional(
        t.Date({
          description:
            'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
        }),
      ),
      shipmentPlanIds: t.Optional(
        t.Array(
          t.String({
            pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment plan ID',
          }),
          {
            minItems: 1,
            maxItems: 100,
            description:
              'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
          },
        ),
      ),
      startedAfter: t.Optional(
        t.Date({
          description:
            'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
        }),
      ),
      startedBefore: t.Optional(
        t.Date({
          description:
            'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postShipmentReportsV4Response202: t.Object(
    {
      shipmentReportId: t.String({
        pattern: '^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment report ID',
      }),
    },
    { additionalProperties: false },
  ),
  postShipmentReportsV4Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postShipmentReportsV4Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postShipmentReportsV4Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postShipmentReportsV4Response404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postShipmentReportsV4Response429: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getShipmentReportsV4VersionResponse200: t.Unknown(),
  getShipmentReportsV4ByShipmentReportIdStatusParams: t.Object({
    shipmentReportId: t.String({
      pattern: '^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment report ID',
    }),
  }),
  getShipmentReportsV4ByShipmentReportIdStatusResponse200: t.Object(
    {
      error: t.Optional(
        t.Object({
          code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
          details: t.Optional(t.Unknown()),
          error: t.String({ description: 'An HTTP error description' }),
          id: t.String({
            format: 'uuid',
            description: 'An error ID that allows you to trace the error details',
          }),
          message: t.Optional(
            t.String({ description: 'Descriptive text that explains the error' }),
          ),
        }),
      ),
      status: t.UnionEnum(['completed', 'failed', 'ongoing', 'pending'], { default: undefined }),
    },
    { additionalProperties: false },
  ),
  getShipmentReportsV4ByShipmentReportIdStatusResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4ByShipmentReportIdStatusResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4ByShipmentReportIdStatusResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4ByShipmentReportIdStatusResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4ByShipmentReportIdStatusResponse429: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4ByShipmentReportIdSummaryParams: t.Object({
    shipmentReportId: t.String({
      pattern: '^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment report ID',
    }),
  }),
  getShipmentReportsV4ByShipmentReportIdSummaryResponse200: t.Object(
    {
      completedAt: t.Date({
        description: 'When generation of the shipment report was completed.\n',
      }),
      createdAt: t.Date({ description: 'When generation of the shipment report was started.\n' }),
      totalLocationCount: t.Integer({
        maximum: 9007199254740991,
        description: 'Count of locations over all segment plans in the shipment report.\n',
      }),
      totalSegmentPlanCount: t.Integer({
        maximum: 9007199254740991,
        description: 'Count of segment plans in the shipments report.\n',
      }),
      totalSegmentsCount: t.Integer({
        maximum: 9007199254740991,
        description: 'Count of segments over all segment plans in the shipment report.\n',
      }),
      totalShipmentPlanCount: t.Integer({
        maximum: 9007199254740991,
        description: 'Count of shipment plans in the shipments report.\n',
      }),
      totalShipmentsCount: t.Integer({
        maximum: 9007199254740991,
        description: 'Count of shipments over all shipment plans in the shipment report.\n',
      }),
    },
    { additionalProperties: false },
  ),
  getShipmentReportsV4ByShipmentReportIdSummaryResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4ByShipmentReportIdSummaryResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4ByShipmentReportIdSummaryResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4ByShipmentReportIdSummaryResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4ByShipmentReportIdSummaryResponse429: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4ByShipmentReportIdByMetricParams: t.Object({
    metric: t.UnionEnum(
      [
        'shipmentPlanPunctualityAtOrigin',
        'shipmentPlanPunctualityAtDestination',
        'segmentPlanPunctualityAtOrigin',
        'segmentPlanPunctualityAtDestination',
        'shipmentPunctualityAtOrigin',
        'shipmentPunctualityAtDestination',
        'segmentPunctualityAtOrigin',
        'segmentPunctualityAtDestination',
        'locationDwelling',
      ],
      { default: undefined },
    ),
    shipmentReportId: t.String({
      pattern: '^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment report ID',
    }),
  }),
  getShipmentReportsV4ByShipmentReportIdByMetricQuery: t.Object({
    pageToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    sort: t.Optional(t.String({ pattern: '^(avg|val):(asc|desc)$' })),
  }),
  getShipmentReportsV4ByShipmentReportIdByMetricResponse200: t.Object({
    count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
    ),
    items: t.Optional(
      t.Array(
        t.Object({
          ids: t.Optional(
            t.Object(
              {
                locationId: t.Optional(
                  t.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Location ID',
                  }),
                ),
                segmentId: t.Optional(
                  t.String({
                    pattern:
                      '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Segment ID',
                  }),
                ),
                segmentPlanId: t.Optional(
                  t.String({
                    pattern:
                      '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Segment plan ID',
                  }),
                ),
                shipmentId: t.Optional(
                  t.String({
                    pattern:
                      '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Shipment ID',
                  }),
                ),
                shipmentPlanId: t.Optional(
                  t.String({
                    pattern:
                      '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Shipment plan ID',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Combination of shipmentId, shipmentPlanId, segmentId, segmentPlanId or locationId based on\nthe given metric.\n',
              },
            ),
          ),
          statistics: t.Optional(
            t.Object(
              {
                avg: t.Optional(
                  t.Number({ description: 'Average value taken over metric values.\n' }),
                ),
                val: t.Optional(t.Number({ description: 'Value of a metric.\n' })),
              },
              {
                additionalProperties: false,
                description: 'Calculated statistics of the given metric.\n',
              },
            ),
          ),
          statisticsCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'How many inputs were used to calculate the given metric.\n',
            }),
          ),
        }),
      ),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of items as specified in request',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
    total: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Total number of items' }),
    ),
  }),
  getShipmentReportsV4ByShipmentReportIdByMetricResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4ByShipmentReportIdByMetricResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4ByShipmentReportIdByMetricResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4ByShipmentReportIdByMetricResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentReportsV4ByShipmentReportIdByMetricResponse429: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
} as const

export type ShipmentReportsModel = {
  [k in keyof typeof ShipmentReportsModel]: UnwrapSchema<(typeof ShipmentReportsModel)[k]>
}
