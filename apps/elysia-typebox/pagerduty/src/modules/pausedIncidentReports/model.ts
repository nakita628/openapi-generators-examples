import { t, type UnwrapSchema } from 'elysia'

export const PausedIncidentReportsModel = {
  getPausedIncidentReportAlertsQuery: t.Object({
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    service_id: t.Optional(t.String({ example: 'P123456' })),
    suspended_by: t.Optional(t.UnionEnum(['auto_pause', 'rules'], { default: undefined })),
  }),
  getPausedIncidentReportAlertsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getPausedIncidentReportAlertsResponse200: t.Object(
    {
      paused_incident_reporting_alerts: t.Optional(
        t.Object(
          {
            since: t.Optional(
              t.String({
                description:
                  'The start of the date range over which the report data is represented.',
              }),
            ),
            until: t.Optional(
              t.String({
                description: 'The end of the date range over which the report data is represented.',
              }),
            ),
            triggered_after_pause_alerts: t.Optional(
              t.Array(
                t.Object({
                  id: t.Optional(t.String({ description: 'The Alert ID' })),
                  service_id: t.Optional(t.String({ description: "The Alert's Service ID" })),
                  created_at: t.Optional(
                    t.String({ description: 'The date/time the Alert was created' }),
                  ),
                }),
                { description: 'An array of Alerts that were triggered after being paused.' },
              ),
            ),
            resolved_after_pause_alerts: t.Optional(
              t.Array(
                t.Object({
                  id: t.Optional(t.String({ description: 'The Alert ID' })),
                  service_id: t.Optional(t.String({ description: "The Alert's Service ID" })),
                  created_at: t.Optional(
                    t.String({ description: 'The date/time the Alert was created' }),
                  ),
                }),
                { description: 'An array of Alerts that were resolved after being paused.' },
              ),
            ),
          },
          {
            description:
              'A list of the 5 most recent paused Alerts that weere triggered and 5 most recent Alerts that were reesolved before being triggerd.',
          },
        ),
      ),
    },
    { description: '' },
  ),
  getPausedIncidentReportAlertsResponse400: t.Unknown(),
  getPausedIncidentReportAlertsResponse403: t.Unknown(),
  getPausedIncidentReportAlertsResponse404: t.Unknown(),
  getPausedIncidentReportAlertsResponse429: t.Unknown(),
  getPausedIncidentReportAlertsResponse500: t.Unknown(),
  getPausedIncidentReportCountsQuery: t.Object({
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    service_id: t.Optional(t.String({ example: 'P123456' })),
    suspended_by: t.Optional(t.UnionEnum(['auto_pause', 'rules'], { default: undefined })),
  }),
  getPausedIncidentReportCountsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getPausedIncidentReportCountsResponse200: t.Object(
    {
      paused_incident_reporting_counts: t.Optional(
        t.Object(
          {
            since: t.Optional(
              t.String({
                description:
                  'The start of the date range over which the report data is represented.',
              }),
            ),
            until: t.Optional(
              t.String({
                description: 'The end of the date range over which the report data is represented.',
              }),
            ),
            paused_count: t.Optional(
              t.Number({
                description: 'The total number of paused Alerts for the Account or Servce.',
              }),
            ),
            triggered_after_pause_count: t.Optional(
              t.Number({
                description:
                  'The total number of paused Alerts for the Account or Service that were triggerd after being paused (non-transient Alerts).',
              }),
            ),
            resolved_after_pause_count: t.Optional(
              t.Number({
                description:
                  'The total number of paused Alerts for the Account or Service that were resolved after being paused and not triggered (transient Alerts).',
              }),
            ),
          },
          {
            description:
              'A representation of Alerts that were paused, triggered after pause, and resolved after pause.',
          },
        ),
      ),
    },
    { description: '' },
  ),
  getPausedIncidentReportCountsResponse400: t.Unknown(),
  getPausedIncidentReportCountsResponse403: t.Unknown(),
  getPausedIncidentReportCountsResponse404: t.Unknown(),
  getPausedIncidentReportCountsResponse429: t.Unknown(),
  getPausedIncidentReportCountsResponse500: t.Unknown(),
} as const

export type PausedIncidentReportsModel = {
  [k in keyof typeof PausedIncidentReportsModel]: UnwrapSchema<
    (typeof PausedIncidentReportsModel)[k]
  >
}
