import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const shipmentsHandler = new Hono()
  .get(
    '/shipments/v4',
    describeRoute({
      description: 'Gets all shipments of the project.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .strictObject({
                    count: z
                      .int()
                      .min(0)
                      .max(100)
                      .meta({ description: 'Number of items returned in the response' }),
                    items: z.array(
                      z
                        .strictObject({
                          autoStart: z
                            .boolean()
                            .meta({
                              description:
                                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                            }),
                          calculatedEta: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Calculated  ETA for the shipment' })
                            .exactOptional(),
                          calculatedEtd: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Calculated ETD for the shipment' })
                            .exactOptional(),
                          createdAt: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'Timestamp indicating when the shipment has been created',
                            })
                            .exactOptional(),
                          description: z
                            .string()
                            .max(1000)
                            .meta({ description: 'Description of the shipment' })
                            .exactOptional(),
                          endedAt: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Timestamp indicating when the shipment ended' })
                            .exactOptional(),
                          name: z
                            .string()
                            .max(50)
                            .meta({ description: 'Name of the shipment' })
                            .exactOptional(),
                          providedEta: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'User provided ETA for the shipment' })
                            .exactOptional(),
                          providedEtd: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'User provided ETD for the shipment' })
                            .exactOptional(),
                          ruleIds: z
                            .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
                            .max(10)
                            .meta({
                              description: 'Array of `ruleId`s to associate with the shipment',
                            })
                            .exactOptional(),
                          segments: z
                            .array(
                              z
                                .strictObject({
                                  calculatedEta: z.iso
                                    .datetime({ offset: true })
                                    .meta({ description: 'Calculated  ETA for the segment' })
                                    .exactOptional(),
                                  calculatedEtd: z.iso
                                    .datetime({ offset: true })
                                    .meta({ description: 'Calculated ETD for the segment' })
                                    .exactOptional(),
                                  createdAt: z.iso
                                    .datetime({ offset: true })
                                    .meta({
                                      description: 'Timestamp indicating when this segment created',
                                    })
                                    .exactOptional(),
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
                                    .meta({ description: 'Destination location of this segment' })
                                    .exactOptional(),
                                  endedAt: z.iso
                                    .datetime({ offset: true })
                                    .meta({
                                      description: 'Timestamp indicating when this segment ended',
                                    })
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
                                    .meta({ description: 'Origin location of this segment' })
                                    .exactOptional(),
                                  providedEta: z.iso
                                    .datetime({ offset: true })
                                    .meta({ description: 'User provided ETA for the segment' })
                                    .exactOptional(),
                                  providedEtd: z.iso
                                    .datetime({ offset: true })
                                    .meta({ description: 'User provided ETD for the segment' })
                                    .exactOptional(),
                                  segmentId: z
                                    .string()
                                    .regex(
                                      /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                                    )
                                    .meta({ description: 'Segment ID' })
                                    .exactOptional(),
                                  startedAt: z.iso
                                    .datetime({ offset: true })
                                    .meta({
                                      description: 'Timestamp indicating when this segment started',
                                    })
                                    .exactOptional(),
                                  status: z
                                    .enum(['pending', 'ongoing', 'completed', 'cancelled'])
                                    .meta({ description: 'Status of the segment' })
                                    .exactOptional(),
                                  trackingId: z
                                    .string()
                                    .min(1)
                                    .max(50)
                                    .meta({
                                      description:
                                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                                    })
                                    .exactOptional(),
                                  transportMode: z
                                    .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                                    .meta({ description: 'Transport mode of the segment' })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Segment details',
                                  examples: [
                                    {
                                      description: 'From factory to port',
                                      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                      endedAt: '2020-05-27T11:40:01Z',
                                      name: 'Truck transport',
                                      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                                      segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                                      startedAt: '2020-05-27T11:40:01Z',
                                      status: 'pending',
                                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                                      transportMode: 'truck',
                                    },
                                  ],
                                }),
                            )
                            .meta({ description: 'Array containing the segment details' }),
                          shipmentId: z
                            .string()
                            .regex(
                              /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                            )
                            .meta({ description: 'Shipment ID' }),
                          shipmentPlanId: z
                            .string()
                            .regex(
                              /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                            )
                            .meta({
                              description:
                                "A shipment plan's id that the shipment was generated from.",
                            })
                            .exactOptional(),
                          startedAt: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Timestamp indicating when the shipment started' })
                            .exactOptional(),
                          status: z
                            .enum(['pending', 'ongoing', 'completed', 'cancelled'])
                            .meta({ description: 'Status of the shipment' }),
                          subShipment: z
                            .boolean()
                            .meta({ description: 'Flag telling if shipment is a subShipment.' })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'Shipment details',
                          examples: [
                            {
                              autoStart: true,
                              description: 'A shipment consisting of one segment',
                              name: 'From Portugal to Panama',
                              ruleIds: [
                                '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
                                '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
                              ],
                              segments: [
                                {
                                  description: 'From factory to port',
                                  destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                  endedAt: '2020-05-27T11:40:01Z',
                                  name: 'Truck transport',
                                  origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                                  segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                                  startedAt: '2020-05-27T11:40:01Z',
                                  status: 'pending',
                                  trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                                  transportMode: 'truck',
                                },
                              ],
                              shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
                              shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a',
                              status: 'pending',
                              subShipment: false,
                            },
                          ],
                        }),
                    ),
                    limit: z
                      .int()
                      .min(1)
                      .max(100)
                      .meta({ description: 'Maximum number of items as specified in request' }),
                    nextPageToken: z
                      .string()
                      .meta({ description: 'Token to fetch the next page (if exists)' })
                      .exactOptional(),
                    total: z
                      .int()
                      .meta({ description: 'Total number of shipments for query' })
                      .exactOptional(),
                  })
                  .meta({
                    examples: [
                      {
                        count: 1,
                        items: [
                          {
                            autoStart: true,
                            description: 'A shipment consisting of one segment',
                            name: 'From Portugal to Panama',
                            segments: [
                              {
                                description: 'From factory to port',
                                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                endedAt: '2020-05-27T11:40:01Z',
                                name: 'Truck transport',
                                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                                segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                                startedAt: '2020-05-27T11:40:01Z',
                                status: 'pending',
                                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                                transportMode: 'truck',
                              },
                            ],
                            shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
                            status: 'pending',
                            subShipment: false,
                          },
                        ],
                        limit: 100,
                      },
                    ],
                  }),
              ),
            },
          },
          description:
            'Response body contains an array of shipment objects, `count` indicates the number of\nreturned items, `limit` indicates the requested maximum amount of records to be returned\nand `pageToken` is the next page token if available.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets all shipments',
      tags: ['Shipments'],
    }),
    validator(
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
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shipments/v4',
    describeRoute({
      description:
        'Creates a new shipment. A shipment consists of segments each representing a part of the\nlogistics journey. A segment spans from a location to another and each segment may be\nassigned a different tracking device.\n\nThe segments of the shipment must form a continuous chain of locations, that is the origin of a\nsegment must match the destination of a previous segment.\n',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .strictObject({
                    shipmentId: z
                      .string()
                      .regex(
                        /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      )
                      .meta({ description: 'Shipment ID' }),
                  })
                  .meta({ examples: [{ shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001' }] }),
              ),
            },
          },
          description: 'Created.\n\nThe shipment has been successfully created.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Creates a shipment',
      tags: ['Shipments'],
    }),
    validator(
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
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    validator(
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
    describeRoute({
      description:
        'Deletes all the shipments of the project.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion.\nIf the header is not provided, the request will fail.\n',
      responses: {
        '204': {
          description: 'Successful (no content).\n\nAll shipments were successfully deleted.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Deletes all shipments',
      tags: ['Shipments'],
    }),
    validator(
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
    validator(
      'header',
      z.object({ 'x-request-id': z.uuid().exactOptional(), 'x-confirm': z.literal('true') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/health',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    message: z.string().meta({ description: 'Health status' }).exactOptional(),
                  })
                  .meta({ examples: [{ message: 'healthy' }] }),
              ),
            },
          },
          description: 'OK\n\nThe service is performing as expected\n',
        },
        '500': {
          description: 'Service unavailable\n\nThe service is not performing as expected\n',
        },
      },
      security: [],
      summary: 'Gets service health',
      tags: ['Shipments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/plans',
    describeRoute({
      description: 'Gets all shipment plans of the project.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  count: z
                    .int()
                    .min(0)
                    .max(100)
                    .meta({ description: 'Number of items returned in the response' }),
                  items: z.array(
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
                        createdAt: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'Timestamp indicating when the shipment plan has been created',
                          })
                          .exactOptional(),
                        description: z
                          .string()
                          .max(1000)
                          .meta({ description: 'Description of the shipment' })
                          .exactOptional(),
                        name: z
                          .string()
                          .max(50)
                          .meta({ description: 'Name of the shipment' })
                          .exactOptional(),
                        ruleIds: z
                          .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
                          .max(10)
                          .meta({
                            description: 'Array of `ruleId`s to associate with the shipment',
                          })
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
                                  .meta({ description: 'Destination location of this segment' })
                                  .exactOptional(),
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
                                  .meta({ description: 'Origin location of this segment' })
                                  .exactOptional(),
                                segmentPlanId: z
                                  .string()
                                  .regex(
                                    /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                                  )
                                  .meta({ description: 'Segment plan ID' })
                                  .exactOptional(),
                                trackingId: z
                                  .string()
                                  .min(1)
                                  .max(50)
                                  .meta({
                                    description:
                                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                                  })
                                  .exactOptional(),
                                transportMode: z
                                  .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                                  .meta({ description: 'Transport mode of the segment' })
                                  .exactOptional(),
                              })
                              .meta({
                                description: 'Segment plan details',
                                examples: [
                                  {
                                    description: 'From factory to port',
                                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                    durationS: 28800,
                                    name: 'Truck transport',
                                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                                    segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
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
                        shipmentPlanId: z
                          .string()
                          .regex(
                            /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          )
                          .meta({ description: 'Shipment plan ID' }),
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
                            createdAt: '2020-05-27T11:40:01Z',
                            description: 'A shipment consisting of four segments',
                            name: 'From Portugal to Panama',
                            ruleIds: [
                              '49716c18-9858-40bb-842a-15bf2ed02c64',
                              'ccc540b3-b2c8-4914-b00f-de518cb56e75',
                            ],
                            segments: [
                              {
                                description: 'From factory to port',
                                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                durationS: 10800,
                                name: 'Truck transport',
                                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                                segmentPlanId: 'e19cec4f-445e-41d0-9f0e-d1304ea707d1',
                                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                                transportMode: 'truck',
                              },
                              {
                                description: 'From port to another port',
                                destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                                durationS: 129600,
                                name: 'Marine transport',
                                origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                segmentPlanId: '6c668d6b-1eeb-46c2-ba12-31265c346c04',
                                trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                                transportMode: 'sea',
                              },
                              {
                                description: 'From port to storage',
                                destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                                durationS: 7200,
                                name: 'Truck transport',
                                origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                                segmentPlanId: 'b331cc64-0c83-4347-8a08-bf984675832f',
                                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                                transportMode: 'truck',
                              },
                            ],
                            shipmentPlanId: 'SHPP-730b08fe-ec44-4e6f-b2b0-1d3cc264981c',
                            subShipment: false,
                          },
                        ],
                      }),
                  ),
                  limit: z
                    .int()
                    .min(1)
                    .max(100)
                    .meta({ description: 'Maximum number of items as specified in request' }),
                  nextPageToken: z
                    .string()
                    .meta({ description: 'Token to fetch the next page (if exists)' })
                    .exactOptional(),
                  total: z.int().min(0).meta({ description: 'Total count of matching results' }),
                }),
              ),
            },
          },
          description:
            'Response body contains an array of shipment plan objects, `count` indicates the number of\nreturned items, `limit` indicates the requested maximum amount of records to be returned\nand `pageToken` is the next page token if available.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Lists all shipment plans',
      tags: ['Shipments'],
    }),
    validator(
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
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shipments/v4/plans',
    describeRoute({
      description:
        'Creates a new shipment plan. A shipment plan is a structure that holds information about a\nrecurring shipment. Like a shipment, a shipment plan also consists of segments each\nrepresenting a part of the logistics journey. A segment spans from a location to another and\neach segment may be assigned a different tracking device. The segments of the shipment must form a\ncontinuous chain of locations, that is the origin of a segment must match the destination of a\nprevious segment.\n\nIn addition to shipments, a predefined duration can be assigned to each segment in the plan.\nThis information will be used to calculate the Estimated Time of Departure (ETD) and\nEstimated Time of Arrival (ETA) when instantiating a shipment from a shipment plan.\n',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .strictObject({
                    shipmentPlanId: z
                      .string()
                      .regex(
                        /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      )
                      .meta({ description: 'Shipment plan ID' }),
                  })
                  .meta({
                    examples: [{ shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a' }],
                  }),
              ),
            },
          },
          description: 'Created.\n\nThe shipment plan has been successfully created.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Creates a shipment plan',
      tags: ['Shipments'],
    }),
    validator(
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
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    validator(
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
    describeRoute({
      description:
        'Deletes all shipment plans of the project. Any shipments instantiated from the plans will\npersist, but the references to the parent plans will be removed.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion.\nIf the header is not provided, the request will fail.\n',
      responses: {
        '204': {
          description:
            'Successful (no content).\n\nAll shipment plans were successfully deleted.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Deletes all shipment plans',
      tags: ['Shipments'],
    }),
    validator(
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
    validator(
      'header',
      z.object({ 'x-request-id': z.uuid().exactOptional(), 'x-confirm': z.literal('true') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/plans/:shipmentPlanId',
    describeRoute({
      description: 'Gets details of a shipment plan identified by the `shipmentPlanId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
                    createdAt: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description: 'Timestamp indicating when the shipment plan has been created',
                      })
                      .exactOptional(),
                    description: z
                      .string()
                      .max(1000)
                      .meta({ description: 'Description of the shipment' })
                      .exactOptional(),
                    name: z
                      .string()
                      .max(50)
                      .meta({ description: 'Name of the shipment' })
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
                              .meta({ description: 'Destination location of this segment' })
                              .exactOptional(),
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
                              .meta({ description: 'Origin location of this segment' })
                              .exactOptional(),
                            segmentPlanId: z
                              .string()
                              .regex(
                                /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                              )
                              .meta({ description: 'Segment plan ID' })
                              .exactOptional(),
                            trackingId: z
                              .string()
                              .min(1)
                              .max(50)
                              .meta({
                                description:
                                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                              })
                              .exactOptional(),
                            transportMode: z
                              .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                              .meta({ description: 'Transport mode of the segment' })
                              .exactOptional(),
                          })
                          .meta({
                            description: 'Segment plan details',
                            examples: [
                              {
                                description: 'From factory to port',
                                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                durationS: 28800,
                                name: 'Truck transport',
                                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                                segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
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
                    shipmentPlanId: z
                      .string()
                      .regex(
                        /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      )
                      .meta({ description: 'Shipment plan ID' }),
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
                        createdAt: '2020-05-27T11:40:01Z',
                        description: 'A shipment consisting of four segments',
                        name: 'From Portugal to Panama',
                        ruleIds: [
                          '49716c18-9858-40bb-842a-15bf2ed02c64',
                          'ccc540b3-b2c8-4914-b00f-de518cb56e75',
                        ],
                        segments: [
                          {
                            description: 'From factory to port',
                            destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                            durationS: 10800,
                            name: 'Truck transport',
                            origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                            segmentPlanId: 'e19cec4f-445e-41d0-9f0e-d1304ea707d1',
                            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                            transportMode: 'truck',
                          },
                          {
                            description: 'From port to another port',
                            destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                            durationS: 129600,
                            name: 'Marine transport',
                            origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                            segmentPlanId: '6c668d6b-1eeb-46c2-ba12-31265c346c04',
                            trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                            transportMode: 'sea',
                          },
                          {
                            description: 'From port to storage',
                            destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                            durationS: 7200,
                            name: 'Truck transport',
                            origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                            segmentPlanId: 'b331cc64-0c83-4347-8a08-bf984675832f',
                            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                            transportMode: 'truck',
                          },
                        ],
                        shipmentPlanId: 'SHPP-730b08fe-ec44-4e6f-b2b0-1d3cc264981c',
                        subShipment: false,
                      },
                    ],
                  }),
              ),
            },
          },
          description: 'Success.\n\nThe shipment plan information was returned\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets a shipment plan details',
      tags: ['Shipments'],
    }),
    validator(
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
    describeRoute({
      description:
        'Deletes a shipment plan identified by the `shipmentPlanId`.\n\nAny shipment instantiated from the plan will persist, but the\nreference to the parent plan will be removed.\n',
      responses: {
        '204': {
          description: 'Successful (no content).\n\nThe shipment plan was successfully deleted.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Deletes a shipment plan',
      tags: ['Shipments'],
    }),
    validator(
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
    describeRoute({
      description:
        'Updates details of a shipment plan identified by the `shipmentPlanId`.\nThis is a partial update, meaning that only the provided\nfields will be updated. If `ruleIds` field is specified, it will replace\nthe existing rules currently associated with the shipment plan.\n\n***Note***:\n`segments` cannot be edited through this API. Changing the order of the segments in a plan\nwould cause shipments created from earlier versions of the plan diverge from a shipment\ninstantiated from the new plan with different segment structure. Individual segments can\nstill be updated via the `shipments/v4/plans/{shipmentPlanId}/{segmentPlanId}` endpoint.\n',
      responses: {
        '204': {
          description: 'Successful (no content)\n\nThe shipment plan information was updated\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Updates a shipment plan details',
      tags: ['Shipments'],
    }),
    validator(
      'param',
      z.object({
        shipmentPlanId: z
          .string()
          .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment plan ID' }),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Gets details of a segment plan identified by the `segmentPlanId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
                      .meta({ description: 'Destination location of this segment' })
                      .exactOptional(),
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
                      .meta({ description: 'Origin location of this segment' })
                      .exactOptional(),
                    segmentPlanId: z
                      .string()
                      .regex(
                        /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      )
                      .meta({ description: 'Segment plan ID' })
                      .exactOptional(),
                    trackingId: z
                      .string()
                      .min(1)
                      .max(50)
                      .meta({
                        description:
                          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                      })
                      .exactOptional(),
                    transportMode: z
                      .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                      .meta({ description: 'Transport mode of the segment' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Segment plan details',
                    examples: [
                      {
                        description: 'From factory to port',
                        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                        durationS: 28800,
                        name: 'Truck transport',
                        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                        segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
                        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                        transportMode: 'truck',
                      },
                    ],
                  }),
              ),
            },
          },
          description: 'Success.\n\nThe segment plan information was returned\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets a segment plan details',
      tags: ['Shipments'],
    }),
    validator(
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
    describeRoute({
      description:
        'Updates details of a segment plan identified by the `segmentPlanId`.\n\nThis is a partial update, meaning that only the provided\nfields will be updated.\n\n***Note***: Updating `origin` and `destination` is prohibited to prevent breaking the chain\nof locations.\n',
      responses: {
        '204': {
          description: 'Successful (no content)\n\nThe segment plan information was updated\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Updates a segment plan details',
      tags: ['Shipments'],
    }),
    validator(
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
    validator(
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
  .get(
    '/shipments/v4/version',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description:
                  'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
              },
            },
          },
          description: 'Success\n',
        },
        '500': {
          description: 'Service unavailable\n\nThe service is not performing as expected\n',
        },
      },
      security: [],
      summary: 'Gets service version',
      tags: ['Shipments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/:shipmentId',
    describeRoute({
      description: 'Gets details of a specific shipment identified by the `shipmentId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .strictObject({
                    autoStart: z
                      .boolean()
                      .meta({
                        description:
                          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                      }),
                    calculatedEta: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Calculated  ETA for the shipment' })
                      .exactOptional(),
                    calculatedEtd: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Calculated ETD for the shipment' })
                      .exactOptional(),
                    createdAt: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description: 'Timestamp indicating when the shipment has been created',
                      })
                      .exactOptional(),
                    description: z
                      .string()
                      .max(1000)
                      .meta({ description: 'Description of the shipment' })
                      .exactOptional(),
                    endedAt: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Timestamp indicating when the shipment ended' })
                      .exactOptional(),
                    name: z
                      .string()
                      .max(50)
                      .meta({ description: 'Name of the shipment' })
                      .exactOptional(),
                    providedEta: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'User provided ETA for the shipment' })
                      .exactOptional(),
                    providedEtd: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'User provided ETD for the shipment' })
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
                            calculatedEta: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Calculated  ETA for the segment' })
                              .exactOptional(),
                            calculatedEtd: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Calculated ETD for the segment' })
                              .exactOptional(),
                            createdAt: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description: 'Timestamp indicating when this segment created',
                              })
                              .exactOptional(),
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
                              .meta({ description: 'Destination location of this segment' })
                              .exactOptional(),
                            endedAt: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Timestamp indicating when this segment ended' })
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
                              .meta({ description: 'Origin location of this segment' })
                              .exactOptional(),
                            providedEta: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'User provided ETA for the segment' })
                              .exactOptional(),
                            providedEtd: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'User provided ETD for the segment' })
                              .exactOptional(),
                            segmentId: z
                              .string()
                              .regex(
                                /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                              )
                              .meta({ description: 'Segment ID' })
                              .exactOptional(),
                            startedAt: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description: 'Timestamp indicating when this segment started',
                              })
                              .exactOptional(),
                            status: z
                              .enum(['pending', 'ongoing', 'completed', 'cancelled'])
                              .meta({ description: 'Status of the segment' })
                              .exactOptional(),
                            trackingId: z
                              .string()
                              .min(1)
                              .max(50)
                              .meta({
                                description:
                                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                              })
                              .exactOptional(),
                            transportMode: z
                              .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                              .meta({ description: 'Transport mode of the segment' })
                              .exactOptional(),
                          })
                          .meta({
                            description: 'Segment details',
                            examples: [
                              {
                                description: 'From factory to port',
                                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                endedAt: '2020-05-27T11:40:01Z',
                                name: 'Truck transport',
                                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                                segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                                startedAt: '2020-05-27T11:40:01Z',
                                status: 'pending',
                                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                                transportMode: 'truck',
                              },
                            ],
                          }),
                      )
                      .meta({ description: 'Array containing the segment details' }),
                    shipmentId: z
                      .string()
                      .regex(
                        /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      )
                      .meta({ description: 'Shipment ID' }),
                    shipmentPlanId: z
                      .string()
                      .regex(
                        /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      )
                      .meta({
                        description: "A shipment plan's id that the shipment was generated from.",
                      })
                      .exactOptional(),
                    startedAt: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Timestamp indicating when the shipment started' })
                      .exactOptional(),
                    status: z
                      .enum(['pending', 'ongoing', 'completed', 'cancelled'])
                      .meta({ description: 'Status of the shipment' }),
                    subShipment: z
                      .boolean()
                      .meta({ description: 'Flag telling if shipment is a subShipment.' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Shipment details',
                    examples: [
                      {
                        autoStart: true,
                        description: 'A shipment consisting of one segment',
                        name: 'From Portugal to Panama',
                        ruleIds: [
                          '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
                          '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
                        ],
                        segments: [
                          {
                            description: 'From factory to port',
                            destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                            endedAt: '2020-05-27T11:40:01Z',
                            name: 'Truck transport',
                            origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                            segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                            startedAt: '2020-05-27T11:40:01Z',
                            status: 'pending',
                            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                            transportMode: 'truck',
                          },
                        ],
                        shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
                        shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a',
                        status: 'pending',
                        subShipment: false,
                      },
                    ],
                  }),
              ),
            },
          },
          description: 'Success.\n\nThe shipment information was returned\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets a shipment details',
      tags: ['Shipments'],
    }),
    validator(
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
    describeRoute({
      description:
        'Deletes a shipment identified by the `shipmentId`.\nAll the data related to the shipment (such as events, associations) will be removed.\n',
      responses: {
        '204': {
          description: 'Successful (no content).\n\nThe shipment was successfully deleted.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Deletes a shipment',
      tags: ['Shipments'],
    }),
    validator(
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
    describeRoute({
      description:
        'Updates details of a shipment identified by the `shipmentId`.\nThis is a partial update, meaning that only the provided fields will be updated,\nexcept when updating segments, the whole segments will be replaced fully.\n\nChanging the status of the shipment affects the statuses of the segments. The following\nstatus changes are allowed:\n* `pending` → `ongoing`\n  * changes the status of the first segment to `ongoing`\n* `pending` → `cancelled`\n  * changes the status of all segments to `cancelled`\n* `ongoing` → `cancelled`\n  * cancels the current `ongoing` segment and all the succeeding segments\n* `ongoing` → `completed`\n  * completes the current `ongoing` segment and cancels all the succeeding segments\n\n***Note***:\n`segments` and `autoStart` can be updated via this API call only if the shipment is in\n`pending` state.\n',
      responses: {
        '204': { description: 'Successful (no content)\n\nThe shipment information was updated\n' },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Updates a shipment details',
      tags: ['Shipments'],
    }),
    validator(
      'param',
      z.object({
        shipmentId: z
          .string()
          .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment ID' }),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Gets details of a segment identified by the `segmentId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .strictObject({
                    calculatedEta: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Calculated  ETA for the segment' })
                      .exactOptional(),
                    calculatedEtd: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Calculated ETD for the segment' })
                      .exactOptional(),
                    createdAt: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Timestamp indicating when this segment created' })
                      .exactOptional(),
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
                      .meta({ description: 'Destination location of this segment' })
                      .exactOptional(),
                    endedAt: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Timestamp indicating when this segment ended' })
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
                      .meta({ description: 'Origin location of this segment' })
                      .exactOptional(),
                    providedEta: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'User provided ETA for the segment' })
                      .exactOptional(),
                    providedEtd: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'User provided ETD for the segment' })
                      .exactOptional(),
                    segmentId: z
                      .string()
                      .regex(
                        /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      )
                      .meta({ description: 'Segment ID' })
                      .exactOptional(),
                    startedAt: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Timestamp indicating when this segment started' })
                      .exactOptional(),
                    status: z
                      .enum(['pending', 'ongoing', 'completed', 'cancelled'])
                      .meta({ description: 'Status of the segment' })
                      .exactOptional(),
                    trackingId: z
                      .string()
                      .min(1)
                      .max(50)
                      .meta({
                        description:
                          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                      })
                      .exactOptional(),
                    transportMode: z
                      .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                      .meta({ description: 'Transport mode of the segment' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Segment details',
                    examples: [
                      {
                        description: 'From factory to port',
                        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                        endedAt: '2020-05-27T11:40:01Z',
                        name: 'Truck transport',
                        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                        segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                        startedAt: '2020-05-27T11:40:01Z',
                        status: 'pending',
                        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                        transportMode: 'truck',
                      },
                    ],
                  }),
              ),
            },
          },
          description: 'Success.\n\nThe segment information was returned\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets a segment details',
      tags: ['Shipments'],
    }),
    validator(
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
    describeRoute({
      description:
        'Updates details of a segment identified by the `segmentId`.\n\nThis is a partial update, meaning that only the provided fields\nwill be updated.\n\nChanging the status of a segment affects the statuses of other segments in the shipment. The\nfollowing status changes are allowed:\n* `pending` → `ongoing`\n  * changes previous `pending` segments to `cancelled`\n  * changes previous `ongoing` segment to `completed` (only for the immediate predecessor of\n    this segment)\n  * changes previous `ongoing` segment to `cancelled` (for segments that are not immediate\n    predecessors of this segment)\n  * previous segments in `cancelled` or `completed` states are not affected\n* `pending` || `ongoing` → `cancelled`\n  * no changes for other segments\n* `ongoing` → `completed`\n  * next segment with status `pending` is changed to `ongoing`\n\n***Note***:\n`trackingId` can be updated through this API call only if the segment is in `pending` state.\n',
      responses: {
        '204': { description: 'Successful (no content)\n\nThe segment information was updated\n' },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Updates a segment details',
      tags: ['Shipments'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'Gets all segments that are assigned to the device with `trackingId` or `shipmentId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z
                    .int()
                    .min(0)
                    .max(100)
                    .meta({ description: 'Number of items returned in the response' })
                    .exactOptional(),
                  items: z
                    .array(
                      z
                        .object({
                          calculatedEta: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Calculated  ETA for the segment' })
                            .exactOptional(),
                          calculatedEtd: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Calculated ETD for the segment' })
                            .exactOptional(),
                          createdAt: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Timestamp indicating when this segment created' })
                            .exactOptional(),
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
                            .meta({ description: 'Destination location of this segment' })
                            .exactOptional(),
                          endedAt: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Timestamp indicating when this segment ended' })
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
                            .meta({ description: 'Origin location of this segment' })
                            .exactOptional(),
                          providedEta: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'User provided ETA for the segment' })
                            .exactOptional(),
                          providedEtd: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'User provided ETD for the segment' })
                            .exactOptional(),
                          segmentId: z
                            .string()
                            .regex(
                              /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                            )
                            .meta({ description: 'Segment ID' })
                            .exactOptional(),
                          shipmentId: z
                            .string()
                            .regex(
                              /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                            )
                            .meta({ description: 'Shipment ID' })
                            .exactOptional(),
                          startedAt: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Timestamp indicating when this segment started' })
                            .exactOptional(),
                          status: z
                            .enum(['pending', 'ongoing', 'completed', 'cancelled'])
                            .meta({ description: 'Status of the segment' })
                            .exactOptional(),
                          trackingId: z
                            .string()
                            .min(1)
                            .max(50)
                            .meta({
                              description:
                                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                            })
                            .exactOptional(),
                          transportMode: z
                            .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                            .meta({ description: 'Transport mode of the segment' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Segment details with shipmentId' }),
                    )
                    .exactOptional(),
                  limit: z
                    .int()
                    .min(1)
                    .max(100)
                    .meta({ description: 'Maximum number of items as specified in request' })
                    .exactOptional(),
                  nextPageToken: z
                    .string()
                    .meta({ description: 'Token to fetch the next page (if exists)' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Success.\n\nThe segment information was returned\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets segments assigned to a device',
      tags: ['Shipments'],
    }),
    validator(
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
    validator(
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
