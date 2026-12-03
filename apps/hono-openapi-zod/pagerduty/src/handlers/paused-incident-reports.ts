import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z
                  .object({
                    paused_incident_reporting_alerts: z
                      .object({
                        since: z
                          .string()
                          .meta({
                            description:
                              'The start of the date range over which the report data is represented.',
                          })
                          .exactOptional(),
                        until: z
                          .string()
                          .meta({
                            description:
                              'The end of the date range over which the report data is represented.',
                          })
                          .exactOptional(),
                        triggered_after_pause_alerts: z
                          .array(
                            z.object({
                              id: z.string().meta({ description: 'The Alert ID' }).exactOptional(),
                              service_id: z
                                .string()
                                .meta({ description: "The Alert's Service ID" })
                                .exactOptional(),
                              created_at: z
                                .string()
                                .meta({ description: 'The date/time the Alert was created' })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'An array of Alerts that were triggered after being paused.',
                          })
                          .exactOptional(),
                        resolved_after_pause_alerts: z
                          .array(
                            z.object({
                              id: z.string().meta({ description: 'The Alert ID' }).exactOptional(),
                              service_id: z
                                .string()
                                .meta({ description: "The Alert's Service ID" })
                                .exactOptional(),
                              created_at: z
                                .string()
                                .meta({ description: 'The date/time the Alert was created' })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'An array of Alerts that were resolved after being paused.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'A list of the 5 most recent paused Alerts that weere triggered and 5 most recent Alerts that were reesolved before being triggerd.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: '' }),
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
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        service_id: z
          .string()
          .meta({ examples: ['P123456'] })
          .exactOptional(),
        suspended_by: z.enum(['auto_pause', 'rules']).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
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
                z
                  .object({
                    paused_incident_reporting_counts: z
                      .object({
                        since: z
                          .string()
                          .meta({
                            description:
                              'The start of the date range over which the report data is represented.',
                          })
                          .exactOptional(),
                        until: z
                          .string()
                          .meta({
                            description:
                              'The end of the date range over which the report data is represented.',
                          })
                          .exactOptional(),
                        paused_count: z
                          .number()
                          .meta({
                            description:
                              'The total number of paused Alerts for the Account or Servce.',
                          })
                          .exactOptional(),
                        triggered_after_pause_count: z
                          .number()
                          .meta({
                            description:
                              'The total number of paused Alerts for the Account or Service that were triggerd after being paused (non-transient Alerts).',
                          })
                          .exactOptional(),
                        resolved_after_pause_count: z
                          .number()
                          .meta({
                            description:
                              'The total number of paused Alerts for the Account or Service that were resolved after being paused and not triggered (transient Alerts).',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'A representation of Alerts that were paused, triggered after pause, and resolved after pause.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: '' }),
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
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        service_id: z
          .string()
          .meta({ examples: ['P123456'] })
          .exactOptional(),
        suspended_by: z.enum(['auto_pause', 'rules']).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
