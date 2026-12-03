import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TeamMetricSchema,
  MaxTeamMetricSchema,
  _400Response,
  _401Response,
  _403Response,
  _429Response,
  _500Response,
} from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams/:teamID/metrics',
    describeRoute({
      summary: 'Team metrics',
      description: 'Get metrics for the team',
      tags: ['auth'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the team metrics',
          content: { 'application/json': { schema: resolver(type(TeamMetricSchema).array()) } },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ teamID: 'string' })),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'end?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamID/metrics/max',
    describeRoute({
      summary: 'Maximum team metrics',
      description: 'Get the maximum metrics for the team in the given interval',
      tags: ['auth'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the team metrics',
          content: { 'application/json': { schema: resolver(MaxTeamMetricSchema) } },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ teamID: 'string' })),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'end?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          ),
        metric: "'concurrent_sandboxes' | 'sandbox_start_rate'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
