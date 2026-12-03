import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const shipmentReportsHandler = new Hono()
  .post(
    '/shipment-reports/v4',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          endedAfter: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
            }),
          ),
          endedBefore: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
            }),
          ),
          shipmentPlanIds: Type.Optional(
            Type.Array(
              Type.String({
                pattern:
                  '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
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
          startedAfter: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
            }),
          ),
          startedBefore: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shipment-reports/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/shipment-reports/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/shipment-reports/v4/:shipmentReportId/status',
    tbValidator(
      'param',
      Type.Object({
        shipmentReportId: Type.String({
          pattern: '^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment report ID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment-reports/v4/:shipmentReportId/summary',
    tbValidator(
      'param',
      Type.Object({
        shipmentReportId: Type.String({
          pattern: '^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment report ID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment-reports/v4/:shipmentReportId/:metric',
    tbValidator(
      'param',
      Type.Object({
        metric: Type.Union([
          Type.Literal('shipmentPlanPunctualityAtOrigin'),
          Type.Literal('shipmentPlanPunctualityAtDestination'),
          Type.Literal('segmentPlanPunctualityAtOrigin'),
          Type.Literal('segmentPlanPunctualityAtDestination'),
          Type.Literal('shipmentPunctualityAtOrigin'),
          Type.Literal('shipmentPunctualityAtDestination'),
          Type.Literal('segmentPunctualityAtOrigin'),
          Type.Literal('segmentPunctualityAtDestination'),
          Type.Literal('locationDwelling'),
        ]),
        shipmentReportId: Type.String({
          pattern: '^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment report ID',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pageToken: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ pattern: '^(avg|val):(asc|desc)$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
