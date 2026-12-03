import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  count: type('number.integer >= 0 & number.integer <= 100').describe(
                    'Number of items returned in the response',
                  ),
                  items: type(
                    type({
                      autoStart: type('boolean').describe(
                        'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                      ),
                      'calculatedEta?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Calculated  ETA for the shipment'),
                      'calculatedEtd?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Calculated ETD for the shipment'),
                      'createdAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp indicating when the shipment has been created'),
                      'description?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                        )
                        .describe('Description of the shipment'),
                      'endedAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp indicating when the shipment ended'),
                      'name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe('Name of the shipment'),
                      'providedEta?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('User provided ETA for the shipment'),
                      'providedEtd?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('User provided ETD for the shipment'),
                      'ruleIds?': type(
                        type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array(),
                      )
                        .and(type('unknown[] <= 10'))
                        .describe('Array of `ruleId`s to associate with the shipment'),
                      segments: type(
                        type({
                          'calculatedEta?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('Calculated  ETA for the segment'),
                          'calculatedEtd?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('Calculated ETD for the segment'),
                          'createdAt?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('Timestamp indicating when this segment created'),
                          'description?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                            )
                            .describe('Description of the segment'),
                          'destination?': type('string')
                            .and(
                              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                            )
                            .describe('Destination location of this segment'),
                          'endedAt?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('Timestamp indicating when this segment ended'),
                          'name?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                            )
                            .describe('Name of the segment'),
                          'origin?': type('string')
                            .and(
                              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                            )
                            .describe('Origin location of this segment'),
                          'providedEta?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('User provided ETA for the segment'),
                          'providedEtd?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('User provided ETD for the segment'),
                          'segmentId?': type('string')
                            .and(
                              /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                            )
                            .describe('Segment ID'),
                          'startedAt?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('Timestamp indicating when this segment started'),
                          'status?': type(
                            "'pending' | 'ongoing' | 'completed' | 'cancelled'",
                          ).describe('Status of the segment'),
                          'trackingId?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                            )
                            .describe(
                              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                            ),
                          'transportMode?': type(
                            "'car' | 'truck' | 'sea' | 'air' | 'undefined'",
                          ).describe('Transport mode of the segment'),
                          '+': 'reject',
                        }).describe('Segment details'),
                      )
                        .array()
                        .describe('Array containing the segment details'),
                      shipmentId: type('string')
                        .and(
                          /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .describe('Shipment ID'),
                      'shipmentPlanId?': type('string')
                        .and(
                          /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .describe("A shipment plan's id that the shipment was generated from."),
                      'startedAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp indicating when the shipment started'),
                      status: type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
                        'Status of the shipment',
                      ),
                      'subShipment?': type('boolean').describe(
                        'Flag telling if shipment is a subShipment.',
                      ),
                      '+': 'reject',
                    }).describe('Shipment details'),
                  ).array(),
                  limit: type('number.integer >= 1 & number.integer <= 100').describe(
                    'Maximum number of items as specified in request',
                  ),
                  'nextPageToken?': type('string').describe(
                    'Token to fetch the next page (if exists)',
                  ),
                  'total?': type('number.integer').describe('Total number of shipments for query'),
                  '+': 'reject',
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'status?': "'pending' | 'ongoing' | 'completed' | 'cancelled'",
        'startedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'startedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'shipmentPlanId?': type('string')
          .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment plan ID'),
        'shipmentId?': 'string',
        'isSubShipment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sort?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').and(
              /^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$/,
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').and(
                  /^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$/,
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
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
                type({
                  shipmentId: type('string')
                    .and(
                      /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .describe('Shipment ID'),
                  '+': 'reject',
                }),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
    validator(
      'json',
      type(
        type({
          'autoStart?': type('boolean').describe(
            'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          ),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Description of the shipment'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Name of the shipment'),
          'providedEta?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('ETA for the shipment'),
          'providedEtd?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('ETD for the shipment'),
          'ruleIds?': type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
            .and(type('unknown[] <= 10'))
            .describe('Array of `ruleId`s to associate with the shipment'),
          segments: type(
            type(
              type({
                'description?': type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                  )
                  .describe('Description of the segment'),
                destination: type('string')
                  .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                  .describe('Destination location of this segment'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Name of the segment'),
                origin: type('string')
                  .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                  .describe('Origin location of this segment'),
                'providedEta?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('ETA for the segment'),
                'providedEtd?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('ETD for the segment'),
                'trackingId?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('ID of the tracking device that produces data for this segment'),
                transportMode: type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
                  'Transport mode of the segment',
                ),
                '+': 'reject',
              }).describe('A segment of a shipment.'),
            ).array(),
          )
            .and(type('1 <= unknown[] <= 20'))
            .describe('Array of objects each defining the origin and destination of the segment'),
          'subShipment?': type('boolean').describe('Flag telling if shipment is a subShipment.'),
          '+': 'reject',
        }).describe('Body for creating a shipment'),
      ).or(
        type({
          'shipmentDeparture?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
          ),
          shipmentPlanId: type('string')
            .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .describe('Shipment plan ID'),
          '+': 'reject',
        }).describe('Create shipment from an existing shipment plan'),
      ),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid', 'x-confirm': "'true'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/health',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'message?': type('string').describe('Health status') })),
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
                type({
                  count: type('number.integer >= 0 & number.integer <= 100').describe(
                    'Number of items returned in the response',
                  ),
                  items: type(
                    type({
                      'autoStart?': type('boolean').describe(
                        'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                      ),
                      'createdAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp indicating when the shipment plan has been created'),
                      'description?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                        )
                        .describe('Description of the shipment'),
                      'name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe('Name of the shipment'),
                      'ruleIds?': type(
                        type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array(),
                      )
                        .and(type('unknown[] <= 10'))
                        .describe('Array of `ruleId`s to associate with the shipment'),
                      segments: type(
                        type(
                          type({
                            'description?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                              )
                              .describe('Description of the segment'),
                            'destination?': type('string')
                              .and(
                                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                              )
                              .describe('Destination location of this segment'),
                            'durationS?': type('number.integer >= 0').describe(
                              'Segment duration in seconds.',
                            ),
                            'name?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                              )
                              .describe('Name of the segment'),
                            'origin?': type('string')
                              .and(
                                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                              )
                              .describe('Origin location of this segment'),
                            'segmentPlanId?': type('string')
                              .and(
                                /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                              )
                              .describe('Segment plan ID'),
                            'trackingId?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                              )
                              .describe(
                                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                              ),
                            'transportMode?': type(
                              "'car' | 'truck' | 'sea' | 'air' | 'undefined'",
                            ).describe('Transport mode of the segment'),
                            '+': 'reject',
                          }).describe('Segment plan details'),
                        ).array(),
                      )
                        .and(type('1 <= unknown[] <= 20'))
                        .describe(
                          'Array of objects each defining the origin and destination of the segment',
                        ),
                      shipmentPlanId: type('string')
                        .and(
                          /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .describe('Shipment plan ID'),
                      'subShipment?': type('boolean').describe(
                        'Flag telling if shipment is a subShipment.',
                      ),
                      '+': 'reject',
                    }),
                  ).array(),
                  limit: type('number.integer >= 1 & number.integer <= 100').describe(
                    'Maximum number of items as specified in request',
                  ),
                  'nextPageToken?': type('string').describe(
                    'Token to fetch the next page (if exists)',
                  ),
                  total: type('number.integer >= 0').describe('Total count of matching results'),
                  '+': 'reject',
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'name?': 'string',
        'shipmentPlanId?': 'string',
        'locationId?': 'string',
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'isSubShipment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').and(/^(shipmentPlanId|name|createdAt):(asc|desc)$/),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').and(/^(shipmentPlanId|name|createdAt):(asc|desc)$/)).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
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
                type({
                  shipmentPlanId: type('string')
                    .and(
                      /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .describe('Shipment plan ID'),
                  '+': 'reject',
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
    validator(
      'json',
      type(
        type({
          'autoStart?': type('boolean').describe(
            'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          ),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Description of the shipment'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Name of the shipment'),
          'ruleIds?': type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
            .and(type('unknown[] <= 10'))
            .describe('Array of `ruleId`s to associate with the shipment'),
          segments: type(
            type(
              type({
                'description?': type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                  )
                  .describe('Description of the segment'),
                destination: type('string')
                  .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                  .describe('Destination location of this segment'),
                'durationS?': type('number.integer >= 0').describe('Segment duration in seconds.'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Name of the segment'),
                origin: type('string')
                  .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                  .describe('Origin location of this segment'),
                'trackingId?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('ID of the tracking device that produces data for this segment'),
                transportMode: type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
                  'Transport mode of the segment',
                ),
                '+': 'reject',
              }).describe('A segment of a shipment.'),
            ).array(),
          )
            .and(type('1 <= unknown[] <= 20'))
            .describe('Array of objects each defining the origin and destination of the segment'),
          'subShipment?': type('boolean').describe('Flag telling if shipment is a subShipment.'),
          '+': 'reject',
        }),
      ).or(
        type({
          'options?': type({
            'calculateDurationsFrom?': type(
              "'actuals' | 'providedEstimate' | 'calculatedEstimate'",
            ).describe(
              'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
            ),
            'copyTrackingIds?': type('boolean').describe(
              'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
            ),
          }).describe('Optional parameters for plan creation'),
          shipmentId: type('string')
            .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .describe('Shipment ID'),
          '+': 'reject',
        }),
      ),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid', 'x-confirm': "'true'" })),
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
                type({
                  'autoStart?': type('boolean').describe(
                    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                  ),
                  'createdAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp indicating when the shipment plan has been created'),
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Description of the shipment'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Name of the shipment'),
                  'ruleIds?': type(
                    type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array(),
                  )
                    .and(type('unknown[] <= 10'))
                    .describe('Array of `ruleId`s to associate with the shipment'),
                  segments: type(
                    type(
                      type({
                        'description?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                          )
                          .describe('Description of the segment'),
                        'destination?': type('string')
                          .and(
                            /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          )
                          .describe('Destination location of this segment'),
                        'durationS?': type('number.integer >= 0').describe(
                          'Segment duration in seconds.',
                        ),
                        'name?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('Name of the segment'),
                        'origin?': type('string')
                          .and(
                            /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          )
                          .describe('Origin location of this segment'),
                        'segmentPlanId?': type('string')
                          .and(
                            /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          )
                          .describe('Segment plan ID'),
                        'trackingId?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe(
                            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                          ),
                        'transportMode?': type(
                          "'car' | 'truck' | 'sea' | 'air' | 'undefined'",
                        ).describe('Transport mode of the segment'),
                        '+': 'reject',
                      }).describe('Segment plan details'),
                    ).array(),
                  )
                    .and(type('1 <= unknown[] <= 20'))
                    .describe(
                      'Array of objects each defining the origin and destination of the segment',
                    ),
                  shipmentPlanId: type('string')
                    .and(
                      /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .describe('Shipment plan ID'),
                  'subShipment?': type('boolean').describe(
                    'Flag telling if shipment is a subShipment.',
                  ),
                  '+': 'reject',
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        shipmentPlanId: type('string')
          .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment plan ID'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        shipmentPlanId: type('string')
          .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment plan ID'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        shipmentPlanId: type('string')
          .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment plan ID'),
      }),
    ),
    validator(
      'json',
      type({
        'autoStart?': type('boolean').describe(
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the shipment'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Name of the shipment'),
        'ruleIds?': type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
          .and(type('unknown[] <= 10'))
          .describe('Array of `ruleId`s to associate with the shipment'),
        'subShipment?': type('boolean').describe('Flag telling if shipment is a subShipment.'),
        '+': 'reject',
      }).describe('Body for updating a shipment plan'),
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
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Description of the segment'),
                  'destination?': type('string')
                    .and(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .describe('Destination location of this segment'),
                  'durationS?': type('number.integer >= 0').describe(
                    'Segment duration in seconds.',
                  ),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Name of the segment'),
                  'origin?': type('string')
                    .and(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .describe('Origin location of this segment'),
                  'segmentPlanId?': type('string')
                    .and(
                      /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .describe('Segment plan ID'),
                  'trackingId?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe(
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                    ),
                  'transportMode?': type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
                    'Transport mode of the segment',
                  ),
                  '+': 'reject',
                }).describe('Segment plan details'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        shipmentPlanId: type('string')
          .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment plan ID'),
        segmentPlanId: type('string')
          .and(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Segment plan ID'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        shipmentPlanId: type('string')
          .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment plan ID'),
        segmentPlanId: type('string')
          .and(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Segment plan ID'),
      }),
    ),
    validator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the segment'),
        'durationS?': type('number.integer >= 0').describe('Segment duration in seconds.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Name of the segment'),
        'trackingId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('ID of the tracking device that produces data for this segment'),
        'transportMode?': type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
          'Transport mode of the segment',
        ),
        '+': 'reject',
      }).describe('A segment of a shipment plan.'),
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
                type({
                  autoStart: type('boolean').describe(
                    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                  ),
                  'calculatedEta?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Calculated  ETA for the shipment'),
                  'calculatedEtd?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Calculated ETD for the shipment'),
                  'createdAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp indicating when the shipment has been created'),
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Description of the shipment'),
                  'endedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp indicating when the shipment ended'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Name of the shipment'),
                  'providedEta?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('User provided ETA for the shipment'),
                  'providedEtd?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('User provided ETD for the shipment'),
                  'ruleIds?': type(
                    type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array(),
                  )
                    .and(type('unknown[] <= 10'))
                    .describe('Array of `ruleId`s to associate with the shipment'),
                  segments: type(
                    type({
                      'calculatedEta?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Calculated  ETA for the segment'),
                      'calculatedEtd?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Calculated ETD for the segment'),
                      'createdAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp indicating when this segment created'),
                      'description?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                        )
                        .describe('Description of the segment'),
                      'destination?': type('string')
                        .and(
                          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .describe('Destination location of this segment'),
                      'endedAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp indicating when this segment ended'),
                      'name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe('Name of the segment'),
                      'origin?': type('string')
                        .and(
                          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .describe('Origin location of this segment'),
                      'providedEta?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('User provided ETA for the segment'),
                      'providedEtd?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('User provided ETD for the segment'),
                      'segmentId?': type('string')
                        .and(
                          /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .describe('Segment ID'),
                      'startedAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp indicating when this segment started'),
                      'status?': type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
                        'Status of the segment',
                      ),
                      'trackingId?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe(
                          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                        ),
                      'transportMode?': type(
                        "'car' | 'truck' | 'sea' | 'air' | 'undefined'",
                      ).describe('Transport mode of the segment'),
                      '+': 'reject',
                    }).describe('Segment details'),
                  )
                    .array()
                    .describe('Array containing the segment details'),
                  shipmentId: type('string')
                    .and(
                      /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .describe('Shipment ID'),
                  'shipmentPlanId?': type('string')
                    .and(
                      /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .describe("A shipment plan's id that the shipment was generated from."),
                  'startedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp indicating when the shipment started'),
                  status: type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
                    'Status of the shipment',
                  ),
                  'subShipment?': type('boolean').describe(
                    'Flag telling if shipment is a subShipment.',
                  ),
                  '+': 'reject',
                }).describe('Shipment details'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        shipmentId: type('string')
          .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment ID'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        shipmentId: type('string')
          .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment ID'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        shipmentId: type('string')
          .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment ID'),
      }),
    ),
    validator(
      'json',
      type({
        'autoStart?': type('boolean').describe(
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the shipment'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Name of the shipment'),
        'providedEta?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ETA for the shipment'),
        'providedEtd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ETD for the shipment'),
        'ruleIds?': type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
          .and(type('unknown[] <= 10'))
          .describe('Array of `ruleId`s to associate with the shipment'),
        'segments?': type(
          type(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Description of the segment'),
              destination: type('string')
                .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .describe('Destination location of this segment'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Name of the segment'),
              origin: type('string')
                .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .describe('Origin location of this segment'),
              'providedEta?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('ETA for the segment'),
              'providedEtd?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('ETD for the segment'),
              'trackingId?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('ID of the tracking device that produces data for this segment'),
              transportMode: type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
                'Transport mode of the segment',
              ),
              '+': 'reject',
            }).describe('A segment of a shipment.'),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 20'))
          .describe('Array of objects each defining the origin and destination of the segment'),
        'status?': type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
          'Status of the shipment',
        ),
        'subShipment?': type('boolean').describe('Flag telling if shipment is a subShipment.'),
        '+': 'reject',
      }).describe('Body for updating a shipment'),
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
                type({
                  'calculatedEta?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Calculated  ETA for the segment'),
                  'calculatedEtd?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Calculated ETD for the segment'),
                  'createdAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp indicating when this segment created'),
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Description of the segment'),
                  'destination?': type('string')
                    .and(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .describe('Destination location of this segment'),
                  'endedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp indicating when this segment ended'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Name of the segment'),
                  'origin?': type('string')
                    .and(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .describe('Origin location of this segment'),
                  'providedEta?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('User provided ETA for the segment'),
                  'providedEtd?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('User provided ETD for the segment'),
                  'segmentId?': type('string')
                    .and(
                      /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .describe('Segment ID'),
                  'startedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp indicating when this segment started'),
                  'status?': type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
                    'Status of the segment',
                  ),
                  'trackingId?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe(
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                    ),
                  'transportMode?': type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
                    'Transport mode of the segment',
                  ),
                  '+': 'reject',
                }).describe('Segment details'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        shipmentId: type('string')
          .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment ID'),
        segmentId: type('string')
          .and(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Segment ID'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        shipmentId: type('string')
          .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment ID'),
        segmentId: type('string')
          .and(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Segment ID'),
      }),
    ),
    validator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the segment'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Name of the segment'),
        'providedEta?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ETA for the segment'),
        'providedEtd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ETD for the segment'),
        'status?': type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
          'Status of the segment',
        ),
        'trackingId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('ID of the tracking device that produces data for the segment'),
        'transportMode?': type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
          'Transport mode of the segment',
        ),
        '+': 'reject',
      }).describe('A segment of a shipment.'),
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
                type({
                  'count?': type('number.integer >= 0 & number.integer <= 100').describe(
                    'Number of items returned in the response',
                  ),
                  'items?': type(
                    type({
                      'calculatedEta?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Calculated  ETA for the segment'),
                      'calculatedEtd?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Calculated ETD for the segment'),
                      'createdAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp indicating when this segment created'),
                      'description?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                        )
                        .describe('Description of the segment'),
                      'destination?': type('string')
                        .and(
                          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .describe('Destination location of this segment'),
                      'endedAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp indicating when this segment ended'),
                      'name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe('Name of the segment'),
                      'origin?': type('string')
                        .and(
                          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .describe('Origin location of this segment'),
                      'providedEta?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('User provided ETA for the segment'),
                      'providedEtd?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('User provided ETD for the segment'),
                      'segmentId?': type('string')
                        .and(
                          /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .describe('Segment ID'),
                      'shipmentId?': type('string')
                        .and(
                          /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .describe('Shipment ID'),
                      'startedAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp indicating when this segment started'),
                      'status?': type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
                        'Status of the segment',
                      ),
                      'trackingId?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe(
                          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                        ),
                      'transportMode?': type(
                        "'car' | 'truck' | 'sea' | 'air' | 'undefined'",
                      ).describe('Transport mode of the segment'),
                    }).describe('Segment details with shipmentId'),
                  ).array(),
                  'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
                    'Maximum number of items as specified in request',
                  ),
                  'nextPageToken?': type('string').describe(
                    'Token to fetch the next page (if exists)',
                  ),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
      }),
    ),
    validator(
      'query',
      type({
        'pageToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'status?': "'pending' | 'ongoing' | 'completed' | 'cancelled'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
