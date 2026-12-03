import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const shipmentsHandler = new Hono()
  .get(
    '/shipments/v4',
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
        pageToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        status: z.enum(['pending', 'ongoing', 'completed', 'cancelled']).exactOptional(),
        startedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        startedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        endedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        endedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        shipmentPlanId: z
          .string()
          .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment plan ID' })
          .exactOptional(),
        shipmentId: z.string().exactOptional(),
        isSubShipment: z.stringbool().exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z
          .union([
            z
              .string()
              .regex(
                /^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$/,
              ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .regex(
                    /^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$/,
                  ),
              ),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shipments/v4',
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
      z.xor([
        z
          .strictObject({
            autoStart: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Description of the shipment' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
            providedEta: z.iso
              .datetime({ offset: true })
              .meta({ description: 'ETA for the shipment' })
              .exactOptional(),
            providedEtd: z.iso
              .datetime({ offset: true })
              .meta({ description: 'ETD for the shipment' })
              .exactOptional(),
            ruleIds: z
              .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
              .max(10)
              .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
              .exactOptional(),
            segments: z
              .array(
                z
                  .strictObject({
                    description: z
                      .string()
                      .max(1000)
                      .meta({ description: 'Description of the segment' })
                      .exactOptional(),
                    destination: z
                      .string()
                      .regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      )
                      .meta({ description: 'Destination location of this segment' }),
                    name: z
                      .string()
                      .max(50)
                      .meta({ description: 'Name of the segment' })
                      .exactOptional(),
                    origin: z
                      .string()
                      .regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      )
                      .meta({ description: 'Origin location of this segment' }),
                    providedEta: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'ETA for the segment' })
                      .exactOptional(),
                    providedEtd: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'ETD for the segment' })
                      .exactOptional(),
                    trackingId: z
                      .string()
                      .min(1)
                      .max(50)
                      .meta({
                        description:
                          'ID of the tracking device that produces data for this segment',
                      })
                      .exactOptional(),
                    transportMode: z
                      .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                      .meta({ description: 'Transport mode of the segment' }),
                  })
                  .meta({
                    description: 'A segment of a shipment.',
                    examples: [
                      {
                        description: 'From factory to port',
                        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                        name: 'Truck transport',
                        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                        transportMode: 'truck',
                      },
                    ],
                  }),
              )
              .min(1)
              .max(20)
              .meta({
                description:
                  'Array of objects each defining the origin and destination of the segment',
              }),
            subShipment: z
              .boolean()
              .default(false)
              .meta({ description: 'Flag telling if shipment is a subShipment.' })
              .exactOptional(),
          })
          .meta({
            description: 'Body for creating a shipment',
            examples: [
              {
                autoStart: true,
                description: 'A shipment consisting of four segments',
                name: 'From Portugal to Panama',
                ruleIds: [
                  '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
                  '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
                ],
                segments: [
                  {
                    description: 'From factory to port',
                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    name: 'Truck transport',
                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                  {
                    description: 'From port to another port',
                    destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                    name: 'Marine transport',
                    origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                    transportMode: 'sea',
                  },
                  {
                    description: 'From port to storage',
                    destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                    name: 'Truck transport',
                    origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                ],
                subShipment: false,
              },
            ],
          }),
        z
          .strictObject({
            shipmentDeparture: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
              })
              .exactOptional(),
            shipmentPlanId: z
              .string()
              .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Shipment plan ID' }),
          })
          .meta({
            description: 'Create shipment from an existing shipment plan',
            examples: [
              {
                shipmentDeparture: '2020-10-23T11:40:01Z',
                shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
              },
            ],
          }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4',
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
    sValidator(
      'header',
      z.object({ 'x-request-id': z.uuid().exactOptional(), 'x-confirm': z.literal('true') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shipments/v4/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/shipments/v4/plans',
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
        pageToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        shipmentPlanId: z.string().exactOptional(),
        locationId: z.string().exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        isSubShipment: z.stringbool().exactOptional(),
        sort: z
          .union([
            z.string().regex(/^(shipmentPlanId|name|createdAt):(asc|desc)$/),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().regex(/^(shipmentPlanId|name|createdAt):(asc|desc)$/)),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shipments/v4/plans',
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
      z.xor([
        z
          .strictObject({
            autoStart: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Description of the shipment' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
            ruleIds: z
              .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
              .max(10)
              .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
              .exactOptional(),
            segments: z
              .array(
                z
                  .strictObject({
                    description: z
                      .string()
                      .max(1000)
                      .meta({ description: 'Description of the segment' })
                      .exactOptional(),
                    destination: z
                      .string()
                      .regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      )
                      .meta({ description: 'Destination location of this segment' }),
                    durationS: z
                      .int()
                      .min(0)
                      .meta({ description: 'Segment duration in seconds.' })
                      .exactOptional(),
                    name: z
                      .string()
                      .max(50)
                      .meta({ description: 'Name of the segment' })
                      .exactOptional(),
                    origin: z
                      .string()
                      .regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      )
                      .meta({ description: 'Origin location of this segment' }),
                    trackingId: z
                      .string()
                      .min(1)
                      .max(50)
                      .meta({
                        description:
                          'ID of the tracking device that produces data for this segment',
                      })
                      .exactOptional(),
                    transportMode: z
                      .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                      .meta({ description: 'Transport mode of the segment' }),
                  })
                  .meta({
                    description: 'A segment of a shipment.',
                    examples: [
                      {
                        description: 'From factory to port',
                        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                        durationS: 28800,
                        name: 'Truck transport',
                        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                        transportMode: 'truck',
                      },
                    ],
                  }),
              )
              .min(1)
              .max(20)
              .meta({
                description:
                  'Array of objects each defining the origin and destination of the segment',
              }),
            subShipment: z
              .boolean()
              .default(false)
              .meta({ description: 'Flag telling if shipment is a subShipment.' })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                autoStart: true,
                description: 'A shipment consisting of four segments',
                name: 'From Portugal to Panama',
                segments: [
                  {
                    description: 'From factory to port',
                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    durationS: 10800,
                    name: 'Truck transport',
                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                  {
                    description: 'From port to another port',
                    destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                    durationS: 129600,
                    name: 'Marine transport',
                    origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                    transportMode: 'sea',
                  },
                  {
                    description: 'From port to storage',
                    destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                    durationS: 7200,
                    name: 'Truck transport',
                    origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                ],
                subShipment: false,
              },
            ],
          }),
        z
          .strictObject({
            options: z
              .object({
                calculateDurationsFrom: z
                  .enum(['actuals', 'providedEstimate', 'calculatedEstimate'])
                  .meta({
                    description:
                      'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
                  })
                  .exactOptional(),
                copyTrackingIds: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Optional parameters for plan creation' })
              .exactOptional(),
            shipmentId: z
              .string()
              .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Shipment ID' }),
          })
          .meta({
            examples: [
              {
                options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
                shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
              },
            ],
          }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/plans',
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
    sValidator(
      'header',
      z.object({ 'x-request-id': z.uuid().exactOptional(), 'x-confirm': z.literal('true') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/plans/:shipmentPlanId',
    sValidator(
      'param',
      z.object({
        shipmentPlanId: z
          .string()
          .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment plan ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/plans/:shipmentPlanId',
    sValidator(
      'param',
      z.object({
        shipmentPlanId: z
          .string()
          .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment plan ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/plans/:shipmentPlanId',
    sValidator(
      'param',
      z.object({
        shipmentPlanId: z
          .string()
          .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment plan ID' }),
      }),
    ),
    sValidator(
      'json',
      z
        .strictObject({
          autoStart: z
            .boolean()
            .meta({
              description:
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            })
            .exactOptional(),
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Description of the shipment' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
          ruleIds: z
            .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
            .max(10)
            .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
            .exactOptional(),
          subShipment: z
            .boolean()
            .meta({ description: 'Flag telling if shipment is a subShipment.' })
            .exactOptional(),
        })
        .meta({ description: 'Body for updating a shipment plan' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/plans/:shipmentPlanId/:segmentPlanId',
    sValidator(
      'param',
      z.object({
        shipmentPlanId: z
          .string()
          .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment plan ID' }),
        segmentPlanId: z
          .string()
          .regex(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Segment plan ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/plans/:shipmentPlanId/:segmentPlanId',
    sValidator(
      'param',
      z.object({
        shipmentPlanId: z
          .string()
          .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment plan ID' }),
        segmentPlanId: z
          .string()
          .regex(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Segment plan ID' }),
      }),
    ),
    sValidator(
      'json',
      z
        .strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Description of the segment' })
            .exactOptional(),
          durationS: z
            .int()
            .min(0)
            .meta({ description: 'Segment duration in seconds.' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
          trackingId: z
            .string()
            .min(1)
            .max(50)
            .meta({ description: 'ID of the tracking device that produces data for this segment' })
            .exactOptional(),
          transportMode: z
            .enum(['car', 'truck', 'sea', 'air', 'undefined'])
            .meta({ description: 'Transport mode of the segment' })
            .exactOptional(),
        })
        .meta({
          description: 'A segment of a shipment plan.',
          examples: [
            {
              description: 'From factory to port',
              durationS: 3600,
              name: 'Truck transport',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shipments/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/shipments/v4/:shipmentId',
    sValidator(
      'param',
      z.object({
        shipmentId: z
          .string()
          .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/:shipmentId',
    sValidator(
      'param',
      z.object({
        shipmentId: z
          .string()
          .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/:shipmentId',
    sValidator(
      'param',
      z.object({
        shipmentId: z
          .string()
          .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment ID' }),
      }),
    ),
    sValidator(
      'json',
      z
        .strictObject({
          autoStart: z
            .boolean()
            .meta({
              description:
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            })
            .exactOptional(),
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Description of the shipment' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
          providedEta: z.iso
            .datetime({ offset: true })
            .meta({ description: 'ETA for the shipment' })
            .exactOptional(),
          providedEtd: z.iso
            .datetime({ offset: true })
            .meta({ description: 'ETD for the shipment' })
            .exactOptional(),
          ruleIds: z
            .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
            .max(10)
            .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
            .exactOptional(),
          segments: z
            .array(
              z
                .strictObject({
                  description: z
                    .string()
                    .max(1000)
                    .meta({ description: 'Description of the segment' })
                    .exactOptional(),
                  destination: z
                    .string()
                    .regex(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .meta({ description: 'Destination location of this segment' }),
                  name: z
                    .string()
                    .max(50)
                    .meta({ description: 'Name of the segment' })
                    .exactOptional(),
                  origin: z
                    .string()
                    .regex(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .meta({ description: 'Origin location of this segment' }),
                  providedEta: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'ETA for the segment' })
                    .exactOptional(),
                  providedEtd: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'ETD for the segment' })
                    .exactOptional(),
                  trackingId: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({
                      description: 'ID of the tracking device that produces data for this segment',
                    })
                    .exactOptional(),
                  transportMode: z
                    .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                    .meta({ description: 'Transport mode of the segment' }),
                })
                .meta({
                  description: 'A segment of a shipment.',
                  examples: [
                    {
                      description: 'From factory to port',
                      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      name: 'Truck transport',
                      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                  ],
                }),
            )
            .min(1)
            .max(20)
            .meta({
              description:
                'Array of objects each defining the origin and destination of the segment',
            })
            .exactOptional(),
          status: z
            .enum(['pending', 'ongoing', 'completed', 'cancelled'])
            .meta({ description: 'Status of the shipment' })
            .exactOptional(),
          subShipment: z
            .boolean()
            .meta({ description: 'Flag telling if shipment is a subShipment.' })
            .exactOptional(),
        })
        .meta({ description: 'Body for updating a shipment' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/:shipmentId/:segmentId',
    sValidator(
      'param',
      z.object({
        shipmentId: z
          .string()
          .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment ID' }),
        segmentId: z
          .string()
          .regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Segment ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/:shipmentId/:segmentId',
    sValidator(
      'param',
      z.object({
        shipmentId: z
          .string()
          .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment ID' }),
        segmentId: z
          .string()
          .regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Segment ID' }),
      }),
    ),
    sValidator(
      'json',
      z
        .strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Description of the segment' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
          providedEta: z.iso
            .datetime({ offset: true })
            .meta({ description: 'ETA for the segment' })
            .exactOptional(),
          providedEtd: z.iso
            .datetime({ offset: true })
            .meta({ description: 'ETD for the segment' })
            .exactOptional(),
          status: z
            .enum(['pending', 'ongoing', 'completed', 'cancelled'])
            .meta({ description: 'Status of the segment' })
            .exactOptional(),
          trackingId: z
            .string()
            .min(1)
            .max(50)
            .meta({ description: 'ID of the tracking device that produces data for the segment' })
            .exactOptional(),
          transportMode: z
            .enum(['car', 'truck', 'sea', 'air', 'undefined'])
            .meta({ description: 'Transport mode of the segment' })
            .exactOptional(),
        })
        .meta({
          description: 'A segment of a shipment.',
          examples: [
            {
              description: 'From factory to port',
              name: 'Truck transport',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/:trackingId/segments',
    sValidator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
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
        status: z.enum(['pending', 'ongoing', 'completed', 'cancelled']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
