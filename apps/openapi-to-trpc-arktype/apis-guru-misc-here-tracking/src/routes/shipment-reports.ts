import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const shipmentReportsRouter = t.router({
  postShipmentReportsV4: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'endedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
        ),
        'endedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
        ),
        'shipmentPlanIds?': type(
          type(
            type('string')
              .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .describe('Shipment plan ID'),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
          ),
        'startedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
        ),
        'startedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
        ),
      }),
    )
    .output(
      type({
        shipmentReportId: type('string')
          .and(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment report ID'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4Health: t.procedure
    .output(type({ 'message?': type('string').describe('Health status') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4Version: t.procedure
    .output(
      type('unknown').describe(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4ShipmentReportIdStatus: t.procedure
    .input(
      type({
        shipmentReportId: type('string')
          .and(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment report ID'),
      }),
    )
    .output(
      type({
        'error?': type({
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
        status: "'completed' | 'failed' | 'ongoing' | 'pending'",
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4ShipmentReportIdSummary: t.procedure
    .input(
      type({
        shipmentReportId: type('string')
          .and(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment report ID'),
      }),
    )
    .output(
      type({
        completedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When generation of the shipment report was completed.\n'),
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When generation of the shipment report was started.\n'),
        totalLocationCount: type('number.integer').describe(
          'Count of locations over all segment plans in the shipment report.\n',
        ),
        totalSegmentPlanCount: type('number.integer').describe(
          'Count of segment plans in the shipments report.\n',
        ),
        totalSegmentsCount: type('number.integer').describe(
          'Count of segments over all segment plans in the shipment report.\n',
        ),
        totalShipmentPlanCount: type('number.integer').describe(
          'Count of shipment plans in the shipments report.\n',
        ),
        totalShipmentsCount: type('number.integer').describe(
          'Count of shipments over all shipment plans in the shipment report.\n',
        ),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4ShipmentReportIdMetric: t.procedure
    .input(
      type({
        metric:
          "'shipmentPlanPunctualityAtOrigin' | 'shipmentPlanPunctualityAtDestination' | 'segmentPlanPunctualityAtOrigin' | 'segmentPlanPunctualityAtDestination' | 'shipmentPunctualityAtOrigin' | 'shipmentPunctualityAtDestination' | 'segmentPunctualityAtOrigin' | 'segmentPunctualityAtDestination' | 'locationDwelling'",
        shipmentReportId: type('string')
          .and(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment report ID'),
        'pageToken?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': type('string').and(/^(avg|val):(asc|desc)$/),
      }),
    )
    .output(
      type({
        'count?': type('number.integer >= 0 & number.integer <= 100').describe(
          'Number of items returned in the response',
        ),
        'items?': type(
          type({
            'ids?': type({
              'locationId?': type('string')
                .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .describe('Location ID'),
              'segmentId?': type('string')
                .and(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .describe('Segment ID'),
              'segmentPlanId?': type('string')
                .and(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .describe('Segment plan ID'),
              'shipmentId?': type('string')
                .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .describe('Shipment ID'),
              'shipmentPlanId?': type('string')
                .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .describe('Shipment plan ID'),
              '+': 'reject',
            }).describe(
              'Combination of shipmentId, shipmentPlanId, segmentId, segmentPlanId or locationId based on\nthe given metric.\n',
            ),
            'statistics?': type({
              'avg?': type('number').describe('Average value taken over metric values.\n'),
              'val?': type('number').describe('Value of a metric.\n'),
              '+': 'reject',
            }).describe('Calculated statistics of the given metric.\n'),
            'statisticsCount?': type('number.integer').describe(
              'How many inputs were used to calculate the given metric.\n',
            ),
          }),
        ).array(),
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of items as specified in request',
        ),
        'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
        'total?': type('number.integer >= 0').describe('Total number of items'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
