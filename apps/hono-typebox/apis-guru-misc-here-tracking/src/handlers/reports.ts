import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const reportsHandler = new Hono()
  .post(
    '/reports/v4',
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
      Type.Object({
        end: Type.String({
          format: 'date-time',
          description:
            'End date of the report period. The end date should be greater than the start date.',
        }),
        ruleId: Type.String({
          format: 'uuid',
          description: 'Rule ID of a dwelling or detention rule.',
        }),
        start: Type.String({
          format: 'date-time',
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
    tbValidator(
      'param',
      Type.Object({
        reportId: Type.String({
          pattern: '^REP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          minLength: 1,
          maxLength: 50,
          description: 'Report ID',
        }),
      }),
    ),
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
        measure: Type.Optional(
          Type.Union([
            Type.Literal('duration'),
            Type.Literal('occurrence'),
            Type.Literal('day'),
            Type.Literal('asset'),
          ]),
        ),
        interval: Type.Optional(
          Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')]),
        ),
        trackingId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
        ),
        geofenceId: Type.Optional(Type.String({ format: 'uuid', description: 'Geofence ID' })),
        groupBy: Type.Optional(Type.Union([Type.Literal('asset'), Type.Literal('geofence')])),
        method: Type.Optional(
          Type.Union([
            Type.Literal('average'),
            Type.Literal('cumulative'),
            Type.Literal('percentage'),
          ]),
        ),
        sort: Type.Optional(
          Type.String({ pattern: '^(timestamp|value|trackingId|geofenceId):(asc|desc)$' }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
