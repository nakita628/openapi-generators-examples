import { t, type UnwrapSchema } from 'elysia'
import {
  OverrideSchema,
  PaginationSchema,
  ScheduleSchema,
  UserSchema,
} from '../../components/schemas'

export const SchedulesModel = {
  listSchedulesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    query: t.Optional(t.String()),
    'include[]': t.Optional(
      t.UnionEnum(['schedule_layers', 'overrides_subschedule', 'final_schedule'], {
        default: undefined,
      }),
    ),
    time_zone: t.Optional(t.String()),
    include_next_oncall_for_user: t.Optional(t.String()),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    'team_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
  }),
  listSchedulesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listSchedulesResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ schedules: t.Array(ScheduleSchema) }),
  ]),
  listSchedulesResponse400: t.Unknown(),
  listSchedulesResponse401: t.Unknown(),
  listSchedulesResponse403: t.Unknown(),
  listSchedulesResponse429: t.Unknown(),
  createScheduleQuery: t.Object({ overflow: t.Optional(t.Boolean({ default: false })) }),
  createScheduleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createScheduleBody: t.Object({ schedule: ScheduleSchema }),
  createScheduleResponse201: t.Object({ schedule: ScheduleSchema }),
  createScheduleResponse400: t.Unknown(),
  createScheduleResponse401: t.Unknown(),
  createScheduleResponse403: t.Unknown(),
  createScheduleResponse429: t.Unknown(),
  getScheduleParams: t.Object({ id: t.String() }),
  getScheduleQuery: t.Object({
    time_zone: t.Optional(t.String()),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    overflow: t.Optional(t.Boolean({ default: false })),
    include_next_oncall_for_user: t.Optional(t.String()),
  }),
  getScheduleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getScheduleResponse200: t.Object({ schedule: ScheduleSchema }),
  getScheduleResponse400: t.Unknown(),
  getScheduleResponse401: t.Unknown(),
  getScheduleResponse403: t.Unknown(),
  getScheduleResponse404: t.Unknown(),
  getScheduleResponse429: t.Unknown(),
  updateScheduleParams: t.Object({ id: t.String() }),
  updateScheduleQuery: t.Object({ overflow: t.Optional(t.Boolean({ default: false })) }),
  updateScheduleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateScheduleBody: t.Object({ schedule: ScheduleSchema }),
  updateScheduleResponse200: t.Object({ schedule: ScheduleSchema }),
  updateScheduleResponse400: t.Unknown(),
  updateScheduleResponse401: t.Unknown(),
  updateScheduleResponse403: t.Unknown(),
  updateScheduleResponse404: t.Unknown(),
  updateScheduleResponse429: t.Unknown(),
  deleteScheduleParams: t.Object({ id: t.String() }),
  deleteScheduleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteScheduleResponse400: t.Unknown(),
  deleteScheduleResponse401: t.Unknown(),
  deleteScheduleResponse403: t.Unknown(),
  deleteScheduleResponse404: t.Unknown(),
  deleteScheduleResponse429: t.Unknown(),
  listSchedulesAuditRecordsParams: t.Object({ id: t.String() }),
  listSchedulesAuditRecordsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
  }),
  listSchedulesAuditRecordsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listSchedulesAuditRecordsResponse400: t.Unknown(),
  listSchedulesAuditRecordsResponse401: t.Unknown(),
  listSchedulesAuditRecordsResponse402: t.Unknown(),
  listSchedulesAuditRecordsResponse403: t.Unknown(),
  listSchedulesAuditRecordsResponse404: t.Unknown(),
  listSchedulesAuditRecordsResponse429: t.Unknown(),
  listSchedulesAuditRecordsResponse500: t.Unknown(),
  listScheduleOverridesParams: t.Object({ id: t.String() }),
  listScheduleOverridesQuery: t.Object({
    since: t.Date(),
    until: t.Date(),
    editable: t.Optional(t.Boolean()),
    overflow: t.Optional(t.Boolean()),
  }),
  listScheduleOverridesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listScheduleOverridesResponse201: t.Object({ overrides: t.Array(OverrideSchema) }),
  listScheduleOverridesResponse400: t.Unknown(),
  listScheduleOverridesResponse401: t.Unknown(),
  listScheduleOverridesResponse403: t.Unknown(),
  listScheduleOverridesResponse404: t.Unknown(),
  listScheduleOverridesResponse429: t.Unknown(),
  createScheduleOverrideParams: t.Object({ id: t.String() }),
  createScheduleOverrideHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createScheduleOverrideBody: t.Object(
    { overrides: t.Optional(t.Array(OverrideSchema)) },
    { description: '' },
  ),
  createScheduleOverrideResponse201: t.Array(
    t.Object({
      status: t.Optional(
        t.Number({
          description:
            'HTTP Status Code reflecting the result of creating this specific override, e.g. 201 for success, 400 for invalid parameters.',
        }),
      ),
      errors: t.Optional(
        t.Array(t.String(), {
          description:
            'If present, an array of strings representing human-readable explanations for errors found.',
        }),
      ),
      override: OverrideSchema,
    }),
    { minItems: 1, uniqueItems: true, description: '' },
  ),
  createScheduleOverrideResponse400: t.Unknown(),
  createScheduleOverrideResponse401: t.Unknown(),
  createScheduleOverrideResponse403: t.Unknown(),
  createScheduleOverrideResponse404: t.Unknown(),
  createScheduleOverrideResponse429: t.Unknown(),
  deleteScheduleOverrideParams: t.Object({ id: t.String(), override_id: t.String() }),
  deleteScheduleOverrideHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteScheduleOverrideResponse401: t.Unknown(),
  deleteScheduleOverrideResponse403: t.Unknown(),
  deleteScheduleOverrideResponse404: t.Unknown(),
  deleteScheduleOverrideResponse429: t.Unknown(),
  listScheduleUsersParams: t.Object({ id: t.String() }),
  listScheduleUsersQuery: t.Object({ since: t.Optional(t.Date()), until: t.Optional(t.Date()) }),
  listScheduleUsersHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listScheduleUsersResponse200: t.Object({
    users: t.Readonly(t.Array(UserSchema, { readOnly: true })),
  }),
  listScheduleUsersResponse400: t.Unknown(),
  listScheduleUsersResponse401: t.Unknown(),
  listScheduleUsersResponse403: t.Unknown(),
  listScheduleUsersResponse404: t.Unknown(),
  listScheduleUsersResponse429: t.Unknown(),
  createSchedulePreviewQuery: t.Object({
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    overflow: t.Optional(t.Boolean({ default: false })),
  }),
  createSchedulePreviewHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createSchedulePreviewBody: t.Object({ schedule: ScheduleSchema }),
  createSchedulePreviewResponse200: t.Object({ schedule: ScheduleSchema }),
  createSchedulePreviewResponse400: t.Unknown(),
  createSchedulePreviewResponse401: t.Unknown(),
  createSchedulePreviewResponse403: t.Unknown(),
  createSchedulePreviewResponse429: t.Unknown(),
} as const

export type SchedulesModel = {
  [k in keyof typeof SchedulesModel]: UnwrapSchema<(typeof SchedulesModel)[k]>
}
