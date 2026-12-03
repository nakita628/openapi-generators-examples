import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ArgumentErrorResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
} from '../components'

export const pausedIncidentReportsHandler = new Hono()
  .get(
    '/paused_incident_reports/alerts',
    describeRoute({
      tags: ['Paused Incident Reports'],
      operationId: 'getPausedIncidentReportAlerts',
      description:
        'Returns the 5 most recent alerts that were triggered after being paused and the 5 most recent alerts that were resolved after being paused for a given reporting period (maximum 6 months lookback period).  Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#paused-incident-reports)\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'Get Paused Incident Reporting on Alerts',
      responses: {
        '200': {
          description:
            'Paused Incident Reporting on Alerts for the Account or scoped to a Service.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    paused_incident_reporting_alerts: Schema.optionalKey(
                      Schema.Struct({
                        since: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The start of the date range over which the report data is represented.',
                          }),
                        ),
                        until: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The end of the date range over which the report data is represented.',
                          }),
                        ),
                        triggered_after_pause_alerts: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'The Alert ID' }),
                              ),
                              service_id: Schema.optionalKey(
                                Schema.String.annotate({ description: "The Alert's Service ID" }),
                              ),
                              created_at: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The date/time the Alert was created',
                                }),
                              ),
                            }),
                          ).annotate({
                            description:
                              'An array of Alerts that were triggered after being paused.',
                          }),
                        ),
                        resolved_after_pause_alerts: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'The Alert ID' }),
                              ),
                              service_id: Schema.optionalKey(
                                Schema.String.annotate({ description: "The Alert's Service ID" }),
                              ),
                              created_at: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The date/time the Alert was created',
                                }),
                              ),
                            }),
                          ).annotate({
                            description:
                              'An array of Alerts that were resolved after being paused.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'A list of the 5 most recent paused Alerts that weere triggered and 5 most recent Alerts that were reesolved before being triggerd.',
                      }),
                    ),
                  }).annotate({ description: '' }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    paused_incident_reporting_counts: {
                      since: '2021-06-01TT13:08:14Z',
                      until: '2021-08-01T13:08:14Z',
                      triggered_after_pause_alerts: [
                        {
                          id: 'PR2P3RW',
                          service_id: 'PPSCXAN',
                          created_at: '2020-10-18T12:01:11Z',
                        },
                      ],
                      resolved_after_pause_alerts: [
                        {
                          id: 'PS2R1RZ',
                          service_id: 'PRS12XW',
                          created_at: '2020-10-17T02:02:10Z',
                        },
                        {
                          id: 'PS1S1SX',
                          service_id: 'PRS12XW',
                          created_at: '2020-10-16T15:02:19Z',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          service_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['P123456'] }),
          ),
          suspended_by: Schema.optionalKey(Schema.Literals(['auto_pause', 'rules'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paused_incident_reports/counts',
    describeRoute({
      tags: ['Paused Incident Reports'],
      operationId: 'getPausedIncidentReportCounts',
      description:
        'Returns reporting counts for paused Incident usage for a given reporting period (maximum 6 months lookback period).  Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#paused-incident-reports)\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'Get Paused Incident Reporting counts',
      responses: {
        '200': {
          description: 'Paused Incident Reporting counts for the Account or scoped to a Service.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    paused_incident_reporting_counts: Schema.optionalKey(
                      Schema.Struct({
                        since: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The start of the date range over which the report data is represented.',
                          }),
                        ),
                        until: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The end of the date range over which the report data is represented.',
                          }),
                        ),
                        paused_count: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The total number of paused Alerts for the Account or Servce.',
                          }),
                        ),
                        triggered_after_pause_count: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The total number of paused Alerts for the Account or Service that were triggerd after being paused (non-transient Alerts).',
                          }),
                        ),
                        resolved_after_pause_count: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The total number of paused Alerts for the Account or Service that were resolved after being paused and not triggered (transient Alerts).',
                          }),
                        ),
                      }).annotate({
                        description:
                          'A representation of Alerts that were paused, triggered after pause, and resolved after pause.',
                      }),
                    ),
                  }).annotate({ description: '' }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    paused_incident_reporting_counts: {
                      since: '2021-06-01TT13:08:14Z',
                      until: '2021-08-01T13:08:14Z',
                      paused_count: 50,
                      triggered_after_pause_count: 12,
                      resolved_after_pause_count: 38,
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          service_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['P123456'] }),
          ),
          suspended_by: Schema.optionalKey(Schema.Literals(['auto_pause', 'rules'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
