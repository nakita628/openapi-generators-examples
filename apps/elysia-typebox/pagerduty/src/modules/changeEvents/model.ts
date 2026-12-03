import { t, type UnwrapSchema } from 'elysia'
import { ChangeEventSchema } from '../../components/schemas'

export const ChangeEventsModel = {
  listChangeEventsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    'team_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    'integration_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
  }),
  listChangeEventsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listChangeEventsResponse200: t.Object({ change_events: t.Optional(t.Array(ChangeEventSchema)) }),
  listChangeEventsResponse400: t.Unknown(),
  listChangeEventsResponse401: t.Unknown(),
  listChangeEventsResponse403: t.Unknown(),
  createChangeEventHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getChangeEventParams: t.Object({ id: t.String() }),
  getChangeEventHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getChangeEventResponse200: t.Object({ change_event: t.Optional(ChangeEventSchema) }),
  getChangeEventResponse400: t.Unknown(),
  getChangeEventResponse401: t.Unknown(),
  getChangeEventResponse403: t.Unknown(),
  getChangeEventResponse404: t.Unknown(),
  updateChangeEventParams: t.Object({ id: t.String() }),
  updateChangeEventHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateChangeEventBody: t.Object({ change_event: ChangeEventSchema }),
  updateChangeEventResponse200: t.Object({ change_event: t.Optional(ChangeEventSchema) }),
  updateChangeEventResponse400: t.Unknown(),
  updateChangeEventResponse401: t.Unknown(),
  updateChangeEventResponse403: t.Unknown(),
  updateChangeEventResponse404: t.Unknown(),
} as const

export type ChangeEventsModel = {
  [k in keyof typeof ChangeEventsModel]: UnwrapSchema<(typeof ChangeEventsModel)[k]>
}
