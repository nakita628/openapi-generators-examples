import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TeamMetricListSchema,
  ErrorSchema,
  IntercomVersionSchema,
  TeamSchema,
  TeamListSchema,
  UnauthorizedResponse,
} from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    describeRoute({
      summary: 'List all teams',
      tags: ['Teams'],
      operationId: 'listTeams',
      description: 'This will return a list of team objects for the App.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: { successful: { value: { type: 'team.list', teams: [] } } },
              schema: resolver(Schema.toStandardSchemaV1(TeamListSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'a77dadbc-1f1e-4875-bac3-f0d09bbc214a',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:team_id',
    describeRoute({
      summary: 'Retrieve a team',
      tags: ['Teams'],
      operationId: 'retrieveTeam',
      description:
        'You can fetch the details of a single team, containing an array of admins that belong to this team.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'team',
                    id: '991267902',
                    name: 'team 1',
                    admin_ids: [],
                    distribution_method: 'round_robin',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TeamSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'fc4b741b-b9f1-4ef9-92c7-eb71e9811df3',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Team not found',
          content: {
            'application/json': {
              examples: {
                'Team not found': {
                  value: {
                    type: 'error.list',
                    request_id: '3ff156ba-a66e-40d4-93ff-cb6e6afc3c9d',
                    errors: [{ code: 'team_not_found', message: 'Team not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:team_id/metrics',
    describeRoute({
      summary: 'Retrieve team metrics',
      tags: ['Teams'],
      operationId: 'getTeamMetrics',
      description:
        'Returns real-time activity metrics for admins in the specified team. For each admin, the response includes counts of open, idle, and snoozed conversations.\n\nThis endpoint requires the `realtime_monitoring` feature to be enabled for your workspace.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMetricListSchema)),
              examples: {
                successful_response: {
                  value: {
                    type: 'team_metric.list',
                    data: [
                      { type: 'team_metric', admin_id: '123', open: 5, idle: 2, snoozed: 1 },
                      { type: 'team_metric', admin_id: '456', open: 3, idle: 0, snoozed: 2 },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': {
          description: 'Feature not enabled',
          content: {
            'application/json': {
              examples: {
                feature_disabled: {
                  value: {
                    type: 'error.list',
                    request_id: 'req-456',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'Real-time monitoring is not enabled for your workspace.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Team not found',
          content: {
            'application/json': {
              examples: {
                team_not_found: {
                  value: {
                    type: 'error.list',
                    request_id: 'req-789',
                    errors: [{ code: 'team_not_found', message: 'Team not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idle_threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1800)))
            .annotate({ jsonSchemaExamples: [1800] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
