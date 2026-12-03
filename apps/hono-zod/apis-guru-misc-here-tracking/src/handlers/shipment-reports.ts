import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const shipmentReportsHandler = new Hono()
  .post(
    '/shipment-reports/v4',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.strictObject({
        endedAfter: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
          })
          .exactOptional(),
        endedBefore: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
          })
          .exactOptional(),
        shipmentPlanIds: z
          .array(
            z
              .string()
              .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Shipment plan ID' }),
          )
          .min(1)
          .max(100)
          .meta({
            description:
              'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
          })
          .exactOptional(),
        startedAfter: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
          })
          .exactOptional(),
        startedBefore: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shipment-reports/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/shipment-reports/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/shipment-reports/v4/:shipmentReportId/status',
    sValidator(
      'param',
      z.object({
        shipmentReportId: z
          .string()
          .regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment report ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment-reports/v4/:shipmentReportId/summary',
    sValidator(
      'param',
      z.object({
        shipmentReportId: z
          .string()
          .regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment report ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment-reports/v4/:shipmentReportId/:metric',
    sValidator(
      'param',
      z.object({
        metric: z.enum([
          'shipmentPlanPunctualityAtOrigin',
          'shipmentPlanPunctualityAtDestination',
          'segmentPlanPunctualityAtOrigin',
          'segmentPlanPunctualityAtDestination',
          'shipmentPunctualityAtOrigin',
          'shipmentPunctualityAtDestination',
          'segmentPunctualityAtOrigin',
          'segmentPunctualityAtDestination',
          'locationDwelling',
        ]),
        shipmentReportId: z
          .string()
          .regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment report ID' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pageToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        sort: z
          .string()
          .regex(/^(avg|val):(asc|desc)$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
