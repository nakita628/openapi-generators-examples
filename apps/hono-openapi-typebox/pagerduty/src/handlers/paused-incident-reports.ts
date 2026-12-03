import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ArgumentErrorResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      paused_incident_reporting_alerts: Type.Optional(
                        Type.Object(
                          {
                            since: Type.Optional(
                              Type.String({
                                description:
                                  'The start of the date range over which the report data is represented.',
                              }),
                            ),
                            until: Type.Optional(
                              Type.String({
                                description:
                                  'The end of the date range over which the report data is represented.',
                              }),
                            ),
                            triggered_after_pause_alerts: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  id: Type.Optional(Type.String({ description: 'The Alert ID' })),
                                  service_id: Type.Optional(
                                    Type.String({ description: "The Alert's Service ID" }),
                                  ),
                                  created_at: Type.Optional(
                                    Type.String({
                                      description: 'The date/time the Alert was created',
                                    }),
                                  ),
                                }),
                                {
                                  description:
                                    'An array of Alerts that were triggered after being paused.',
                                },
                              ),
                            ),
                            resolved_after_pause_alerts: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  id: Type.Optional(Type.String({ description: 'The Alert ID' })),
                                  service_id: Type.Optional(
                                    Type.String({ description: "The Alert's Service ID" }),
                                  ),
                                  created_at: Type.Optional(
                                    Type.String({
                                      description: 'The date/time the Alert was created',
                                    }),
                                  ),
                                }),
                                {
                                  description:
                                    'An array of Alerts that were resolved after being paused.',
                                },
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
      toStandardSchemaV1(
        Type.Object({
          since: Type.Optional(Type.String({ format: 'date-time' })),
          until: Type.Optional(Type.String({ format: 'date-time' })),
          service_id: Type.Optional(Type.String({ examples: ['P123456'] })),
          suspended_by: Type.Optional(
            Type.Union([Type.Literal('auto_pause'), Type.Literal('rules')]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      paused_incident_reporting_counts: Type.Optional(
                        Type.Object(
                          {
                            since: Type.Optional(
                              Type.String({
                                description:
                                  'The start of the date range over which the report data is represented.',
                              }),
                            ),
                            until: Type.Optional(
                              Type.String({
                                description:
                                  'The end of the date range over which the report data is represented.',
                              }),
                            ),
                            paused_count: Type.Optional(
                              Type.Number({
                                description:
                                  'The total number of paused Alerts for the Account or Servce.',
                              }),
                            ),
                            triggered_after_pause_count: Type.Optional(
                              Type.Number({
                                description:
                                  'The total number of paused Alerts for the Account or Service that were triggerd after being paused (non-transient Alerts).',
                              }),
                            ),
                            resolved_after_pause_count: Type.Optional(
                              Type.Number({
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
      toStandardSchemaV1(
        Type.Object({
          since: Type.Optional(Type.String({ format: 'date-time' })),
          until: Type.Optional(Type.String({ format: 'date-time' })),
          service_id: Type.Optional(Type.String({ examples: ['P123456'] })),
          suspended_by: Type.Optional(
            Type.Union([Type.Literal('auto_pause'), Type.Literal('rules')]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
