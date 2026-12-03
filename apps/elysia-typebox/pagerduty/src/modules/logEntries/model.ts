import { t, type UnwrapSchema } from 'elysia'
import {
  AcknowledgeLogEntrySchema,
  AnnotateLogEntrySchema,
  AssignLogEntrySchema,
  DelegateLogEntrySchema,
  EscalateLogEntrySchema,
  ExhaustEscalationPathLogEntrySchema,
  NotifyLogEntrySchema,
  PaginationSchema,
  ReachAckLimitLogEntrySchema,
  ReachTriggerLimitLogEntrySchema,
  RepeatEscalationPathLogEntrySchema,
  ResolveLogEntrySchema,
  SnoozeLogEntrySchema,
  TriggerLogEntrySchema,
  UnacknowledgeLogEntrySchema,
  UrgencyChangeLogEntrySchema,
} from '../../components/schemas'

export const LogEntriesModel = {
  listLogEntriesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    time_zone: t.Optional(t.String()),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    is_overview: t.Optional(t.Boolean({ default: false })),
    'include[]': t.Optional(
      t.UnionEnum(['incidents', 'services', 'channels', 'teams'], { default: undefined }),
    ),
    'team_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
  }),
  listLogEntriesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listLogEntriesResponse200: t.Intersect([
    PaginationSchema,
    t.Object({
      log_entries: t.Array(
        t.Union([
          AcknowledgeLogEntrySchema,
          AnnotateLogEntrySchema,
          AssignLogEntrySchema,
          DelegateLogEntrySchema,
          EscalateLogEntrySchema,
          ExhaustEscalationPathLogEntrySchema,
          NotifyLogEntrySchema,
          ReachAckLimitLogEntrySchema,
          ReachTriggerLimitLogEntrySchema,
          RepeatEscalationPathLogEntrySchema,
          ResolveLogEntrySchema,
          SnoozeLogEntrySchema,
          TriggerLogEntrySchema,
          UnacknowledgeLogEntrySchema,
          UrgencyChangeLogEntrySchema,
        ]),
      ),
    }),
  ]),
  listLogEntriesResponse400: t.Unknown(),
  listLogEntriesResponse401: t.Unknown(),
  listLogEntriesResponse403: t.Unknown(),
  listLogEntriesResponse429: t.Unknown(),
  getLogEntryParams: t.Object({ id: t.String() }),
  getLogEntryQuery: t.Object({
    time_zone: t.Optional(t.String()),
    'include[]': t.Optional(
      t.UnionEnum(['incidents', 'services', 'channels', 'teams'], { default: undefined }),
    ),
  }),
  getLogEntryHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getLogEntryResponse200: t.Object({
    log_entry: t.Union([
      AcknowledgeLogEntrySchema,
      AnnotateLogEntrySchema,
      AssignLogEntrySchema,
      DelegateLogEntrySchema,
      EscalateLogEntrySchema,
      ExhaustEscalationPathLogEntrySchema,
      NotifyLogEntrySchema,
      ReachAckLimitLogEntrySchema,
      ReachTriggerLimitLogEntrySchema,
      RepeatEscalationPathLogEntrySchema,
      ResolveLogEntrySchema,
      SnoozeLogEntrySchema,
      TriggerLogEntrySchema,
      UnacknowledgeLogEntrySchema,
      UrgencyChangeLogEntrySchema,
    ]),
  }),
  getLogEntryResponse400: t.Unknown(),
  getLogEntryResponse401: t.Unknown(),
  getLogEntryResponse403: t.Unknown(),
  getLogEntryResponse404: t.Unknown(),
  getLogEntryResponse429: t.Unknown(),
  updateLogEntryChannelParams: t.Object({ id: t.String() }),
  updateLogEntryChannelHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
    from: t.String({ format: 'email' }),
  }),
  updateLogEntryChannelBody: t.Object({
    channel: t.Object(
      {
        details: t.String({ description: 'New channel details' }),
        type: t.UnionEnum(['web_trigger', 'mobile'], {
          description: 'Channel type. Cannot be changed and must match the present value.',
          default: undefined,
        }),
      },
      { description: 'The parameters to update.' },
    ),
  }),
  updateLogEntryChannelResponse400: t.Unknown(),
  updateLogEntryChannelResponse401: t.Unknown(),
  updateLogEntryChannelResponse403: t.Unknown(),
  updateLogEntryChannelResponse404: t.Unknown(),
  updateLogEntryChannelResponse429: t.Unknown(),
} as const

export type LogEntriesModel = {
  [k in keyof typeof LogEntriesModel]: UnwrapSchema<(typeof LogEntriesModel)[k]>
}
