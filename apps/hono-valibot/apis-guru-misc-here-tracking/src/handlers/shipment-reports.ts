import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const shipmentReportsHandler = new Hono()
  .post(
    '/shipment-reports/v4',
    sValidator(
      'query',
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          endedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
            ),
          ),
          endedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
            ),
          ),
          shipmentPlanIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ),
                  v.description('Shipment plan ID'),
                ),
              ),
              v.minLength(1),
              v.maxLength(100),
            ),
            v.description(
              'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
            ),
          ),
          startedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
            ),
          ),
          startedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shipment-reports/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/shipment-reports/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/shipment-reports/v4/:shipmentReportId/status',
    sValidator(
      'param',
      v.object({
        shipmentReportId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment report ID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment-reports/v4/:shipmentReportId/summary',
    sValidator(
      'param',
      v.object({
        shipmentReportId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment report ID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment-reports/v4/:shipmentReportId/:metric',
    sValidator(
      'param',
      v.object({
        metric: v.picklist([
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
        shipmentReportId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment report ID'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pageToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.pipe(v.string(), v.regex(/^(avg|val):(asc|desc)$/))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
