import { Elysia, t } from 'elysia'
import {
  APIRequestLogSchema,
  ChangeLogSchema,
  ClientSessionSubjectSchema,
  FlowLogSchema,
  GatewaySessionSubjectSchema,
  LogSchema,
  LogResponseSchema,
  LogsResponseSchema,
  SessionLogSchema,
  SubjectSchema,
} from '../../components/schemas'
import { LogsModel } from './model'

export const logs = new Elysia()
  .model({
    APIRequestLog: APIRequestLogSchema,
    ChangeLog: ChangeLogSchema,
    ClientSessionSubject: ClientSessionSubjectSchema,
    FlowLog: FlowLogSchema,
    GatewaySessionSubject: GatewaySessionSubjectSchema,
    Log: LogSchema,
    LogResponse: LogResponseSchema,
    LogsResponse: LogsResponseSchema,
    SessionLog: SessionLogSchema,
    Subject: SubjectSchema,
  })
  .get('/logs/:log_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogsModel.PortalAPILogControllerShowParams,
    response: {
      200: 'LogResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Logs'],
      summary: 'Show Log',
      description:
        "Fetches a single Log entry by its `log_id`. The entry's type is\ndetermined from the `log_id` itself: its first character identifies\nthe log stream (`c` change, `5` session, `f` flow, `a` api_request).\n",
      operationId: 'PortalAPI.LogController.show',
    },
  })
  .get('/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogsModel.PortalAPILogControllerIndexQuery,
    response: { 200: 'LogsResponse', 400: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'List Logs',
      description:
        "Retrieves Firezone audit, session, network flow, or REST API request logs\nfor the authenticated account. Use this to investigate configuration\nchanges, review session activity, or troubleshoot network access and API\nrequests. Returns a page of log entries, most recent first.\n\n- `change`: audit entries recording each insert, update, or delete event\n  against an account-scoped object, most recent first.\n- `session`: one entry per Client, Gateway, or Portal session created,\n  most recent first.\n- `flow`: one entry per network flow reported by Clients and Gateways,\n  most recently started first.\n- `api_request`: one entry per authenticated REST API request, most\n  recent first.\n\nSelect one log stream with the required `type` argument. Narrow results\nwith `begin` and `end` RFC 3339 timestamps, for example\n`2026-05-26T00:00:00Z`. The inclusive window applies to the entry's\n`timestamp`, or `flow_start` for flows. Non-UTC offsets are converted\nto UTC. The default window is the last 90 days; `begin` must not be\nlater than `end`.\n\nResults can be further narrowed by `actor_id` (every type) or\n`actor_email` (`change`, `session`, and `flow`), which matches the\nemail recorded when the entry was created. API requests are made by\nAPI clients, which have no email, so `actor_email` is not supported\nfor `api_request`.\n\nReturns up to `limit` entries (default 50, maximum 100). Pass the\n`next_page` cursor from the response's `metadata` as `page_cursor`\nto retrieve the next page.\n",
      operationId: 'PortalAPI.LogController.index',
    },
  })
