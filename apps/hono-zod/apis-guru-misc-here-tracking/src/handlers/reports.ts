import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reportsHandler = new Hono()
  .post(
    '/reports/v4',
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
      z.object({
        end: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'End date of the report period. The end date should be greater than the start date.',
          }),
        ruleId: z.uuid().meta({ description: 'Rule ID of a dwelling or detention rule.' }),
        start: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Start date and time of the report period. When getting reports per interval, this timestamp\ndefines the start of the interval day, week or month.\n\nFor example, to make the report week start on Monday midnight 1st March 2021 in timezone UTC+1:00,\nset the `start` parameter to be `2021-02-28T23:00:00.000Z` (GMT). Now when getting interval reports,\nthe first week would contain data between `2021-02-28T23:00:00.000Z` and `2021-03-07T23:00:00.000Z` (GMT).\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/reports/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/reports/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/v4/:reportId',
    sValidator(
      'param',
      z.object({
        reportId: z
          .string()
          .regex(/^REP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .min(1)
          .max(50)
          .meta({ description: 'Report ID' }),
      }),
    ),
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
        measure: z.enum(['duration', 'occurrence', 'day', 'asset']).exactOptional(),
        interval: z.enum(['day', 'week', 'month']).exactOptional(),
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          })
          .exactOptional(),
        geofenceId: z.uuid().meta({ description: 'Geofence ID' }).exactOptional(),
        groupBy: z.enum(['asset', 'geofence']).exactOptional(),
        method: z.enum(['average', 'cumulative', 'percentage']).exactOptional(),
        sort: z
          .string()
          .regex(/^(timestamp|value|trackingId|geofenceId):(asc|desc)$/)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
