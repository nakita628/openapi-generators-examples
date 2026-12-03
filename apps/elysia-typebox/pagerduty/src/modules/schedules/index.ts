import { Elysia, t } from 'elysia'
import {
  AuditMetadataSchema,
  AuditRecordSchema,
  AuditRecordResponseSchemaSchema,
  ContactMethodReferenceSchema,
  CursorPaginationSchema,
  EscalationPolicyReferenceSchema,
  NotificationRuleReferenceSchema,
  OverrideSchema,
  PaginationSchema,
  ReferenceSchema,
  RestrictionSchema,
  ScheduleSchema,
  ScheduleLayerSchema,
  ScheduleLayerEntrySchema,
  ScheduleLayerUserSchema,
  SubScheduleSchema,
  TeamReferenceSchema,
  UserSchema,
  UserReferenceSchema,
} from '../../components/schemas'
import { SchedulesModel } from './model'

export const schedules = new Elysia()
  .model({
    AuditMetadata: AuditMetadataSchema,
    AuditRecord: AuditRecordSchema,
    AuditRecordResponseSchema: AuditRecordResponseSchemaSchema,
    ContactMethodReference: ContactMethodReferenceSchema,
    CursorPagination: CursorPaginationSchema,
    EscalationPolicyReference: EscalationPolicyReferenceSchema,
    NotificationRuleReference: NotificationRuleReferenceSchema,
    Override: OverrideSchema,
    Pagination: PaginationSchema,
    Reference: ReferenceSchema,
    Restriction: RestrictionSchema,
    Schedule: ScheduleSchema,
    ScheduleLayer: ScheduleLayerSchema,
    ScheduleLayerEntry: ScheduleLayerEntrySchema,
    ScheduleLayerUser: ScheduleLayerUserSchema,
    SubSchedule: SubScheduleSchema,
    TeamReference: TeamReferenceSchema,
    User: UserSchema,
    UserReference: UserReferenceSchema,
  })
  .get('/schedules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.listSchedulesQuery,
    headers: SchedulesModel.listSchedulesHeaders,
    response: {
      200: SchedulesModel.listSchedulesResponse200,
      400: SchedulesModel.listSchedulesResponse400,
      401: SchedulesModel.listSchedulesResponse401,
      403: SchedulesModel.listSchedulesResponse403,
      429: SchedulesModel.listSchedulesResponse429,
    },
    detail: {
      tags: ['Schedules'],
      summary: 'List schedules',
      description:
        'List the on-call schedules.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.read`\n',
      operationId: 'listSchedules',
    },
  })
  .post('/schedules', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.createScheduleQuery,
    headers: SchedulesModel.createScheduleHeaders,
    body: SchedulesModel.createScheduleBody,
    response: {
      201: SchedulesModel.createScheduleResponse201,
      400: SchedulesModel.createScheduleResponse400,
      401: SchedulesModel.createScheduleResponse401,
      403: SchedulesModel.createScheduleResponse403,
      429: SchedulesModel.createScheduleResponse429,
    },
    detail: {
      tags: ['Schedules'],
      summary: 'Create a schedule',
      description:
        'Create a new on-call schedule.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      operationId: 'createSchedule',
    },
  })
  .get('/schedules/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.getScheduleParams,
    query: SchedulesModel.getScheduleQuery,
    headers: SchedulesModel.getScheduleHeaders,
    response: {
      200: SchedulesModel.getScheduleResponse200,
      400: SchedulesModel.getScheduleResponse400,
      401: SchedulesModel.getScheduleResponse401,
      403: SchedulesModel.getScheduleResponse403,
      404: SchedulesModel.getScheduleResponse404,
      429: SchedulesModel.getScheduleResponse429,
    },
    detail: {
      tags: ['Schedules'],
      summary: 'Get a schedule',
      description:
        'Show detailed information about a schedule, including entries for each layer.\nScoped OAuth requires: `schedules.read`\n',
      operationId: 'getSchedule',
    },
  })
  .put('/schedules/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.updateScheduleParams,
    query: SchedulesModel.updateScheduleQuery,
    headers: SchedulesModel.updateScheduleHeaders,
    body: SchedulesModel.updateScheduleBody,
    response: {
      200: SchedulesModel.updateScheduleResponse200,
      400: SchedulesModel.updateScheduleResponse400,
      401: SchedulesModel.updateScheduleResponse401,
      403: SchedulesModel.updateScheduleResponse403,
      404: SchedulesModel.updateScheduleResponse404,
      429: SchedulesModel.updateScheduleResponse429,
    },
    detail: {
      tags: ['Schedules'],
      summary: 'Update a schedule',
      description:
        'Update an existing on-call schedule.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      operationId: 'updateSchedule',
    },
  })
  .delete('/schedules/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.deleteScheduleParams,
    headers: SchedulesModel.deleteScheduleHeaders,
    response: {
      204: t.Void(),
      400: SchedulesModel.deleteScheduleResponse400,
      401: SchedulesModel.deleteScheduleResponse401,
      403: SchedulesModel.deleteScheduleResponse403,
      404: SchedulesModel.deleteScheduleResponse404,
      429: SchedulesModel.deleteScheduleResponse429,
    },
    detail: {
      tags: ['Schedules'],
      summary: 'Delete a schedule',
      description:
        'Delete an on-call schedule.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      operationId: 'deleteSchedule',
    },
  })
  .get('/schedules/:id/audit/records', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.listSchedulesAuditRecordsParams,
    query: SchedulesModel.listSchedulesAuditRecordsQuery,
    headers: SchedulesModel.listSchedulesAuditRecordsHeaders,
    response: {
      200: 'AuditRecordResponseSchema',
      400: SchedulesModel.listSchedulesAuditRecordsResponse400,
      401: SchedulesModel.listSchedulesAuditRecordsResponse401,
      402: SchedulesModel.listSchedulesAuditRecordsResponse402,
      403: SchedulesModel.listSchedulesAuditRecordsResponse403,
      404: SchedulesModel.listSchedulesAuditRecordsResponse404,
      429: SchedulesModel.listSchedulesAuditRecordsResponse429,
      500: SchedulesModel.listSchedulesAuditRecordsResponse500,
    },
    detail: {
      tags: ['Schedules'],
      summary: 'List audit records for a schedule',
      description:
        'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      operationId: 'listSchedulesAuditRecords',
    },
  })
  .get('/schedules/:id/overrides', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.listScheduleOverridesParams,
    query: SchedulesModel.listScheduleOverridesQuery,
    headers: SchedulesModel.listScheduleOverridesHeaders,
    response: {
      201: SchedulesModel.listScheduleOverridesResponse201,
      400: SchedulesModel.listScheduleOverridesResponse400,
      401: SchedulesModel.listScheduleOverridesResponse401,
      403: SchedulesModel.listScheduleOverridesResponse403,
      404: SchedulesModel.listScheduleOverridesResponse404,
      429: SchedulesModel.listScheduleOverridesResponse429,
    },
    detail: {
      tags: ['Schedules'],
      summary: 'List overrides',
      description:
        'List overrides for a given time range.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.read`\n',
      operationId: 'listScheduleOverrides',
    },
  })
  .post('/schedules/:id/overrides', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.createScheduleOverrideParams,
    headers: SchedulesModel.createScheduleOverrideHeaders,
    body: SchedulesModel.createScheduleOverrideBody,
    response: {
      201: SchedulesModel.createScheduleOverrideResponse201,
      400: SchedulesModel.createScheduleOverrideResponse400,
      401: SchedulesModel.createScheduleOverrideResponse401,
      403: SchedulesModel.createScheduleOverrideResponse403,
      404: SchedulesModel.createScheduleOverrideResponse404,
      429: SchedulesModel.createScheduleOverrideResponse429,
    },
    detail: {
      tags: ['Schedules'],
      summary: 'Create one or more overrides',
      description:
        'Create one or more overrides, each for a specific user covering a specified time range. If you create an override on top of an existing override, the last created override will have priority.\n\nA Schedule determines the time periods that users are On-Call.\n\nNote: An older implementation of this endpoint only supported creating a single ocverride per request. That functionality is still supported, but deprecated and may be removed in the future.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      operationId: 'createScheduleOverride',
    },
  })
  .delete('/schedules/:id/overrides/:override_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.deleteScheduleOverrideParams,
    headers: SchedulesModel.deleteScheduleOverrideHeaders,
    response: {
      200: t.Void(),
      204: t.Void(),
      401: SchedulesModel.deleteScheduleOverrideResponse401,
      403: SchedulesModel.deleteScheduleOverrideResponse403,
      404: SchedulesModel.deleteScheduleOverrideResponse404,
      429: SchedulesModel.deleteScheduleOverrideResponse429,
    },
    detail: {
      tags: ['Schedules'],
      summary: 'Delete an override',
      description:
        'Remove an override.\n\nYou cannot remove a past override.\n\nIf the override start time is before the current time, but the end time is after the current time, the override will be truncated to the current time.\n\nIf the override is truncated, the status code will be 200 OK, as opposed to a 204 No Content for a successful delete.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      operationId: 'deleteScheduleOverride',
    },
  })
  .get('/schedules/:id/users', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.listScheduleUsersParams,
    query: SchedulesModel.listScheduleUsersQuery,
    headers: SchedulesModel.listScheduleUsersHeaders,
    response: {
      200: SchedulesModel.listScheduleUsersResponse200,
      400: SchedulesModel.listScheduleUsersResponse400,
      401: SchedulesModel.listScheduleUsersResponse401,
      403: SchedulesModel.listScheduleUsersResponse403,
      404: SchedulesModel.listScheduleUsersResponse404,
      429: SchedulesModel.listScheduleUsersResponse429,
    },
    detail: {
      tags: ['Schedules'],
      summary: 'List users on call.',
      description:
        'List all of the users on call in a given schedule for a given time range.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `users.read`\n',
      operationId: 'listScheduleUsers',
    },
  })
  .post('/schedules/preview', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.createSchedulePreviewQuery,
    headers: SchedulesModel.createSchedulePreviewHeaders,
    body: SchedulesModel.createSchedulePreviewBody,
    response: {
      200: SchedulesModel.createSchedulePreviewResponse200,
      400: SchedulesModel.createSchedulePreviewResponse400,
      401: SchedulesModel.createSchedulePreviewResponse401,
      403: SchedulesModel.createSchedulePreviewResponse403,
      429: SchedulesModel.createSchedulePreviewResponse429,
    },
    detail: {
      tags: ['Schedules'],
      summary: 'Preview a schedule',
      description:
        'Preview what an on-call schedule would look like without saving it.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      operationId: 'createSchedulePreview',
    },
  })
