import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(TeamMetricSchema)) } },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ teamID: z.string() })),
    validator(
      'query',
      z.object({
        start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        end: z.coerce
          .bigint()
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          })
          .exactOptional(),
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
    validator('param', z.object({ teamID: z.string() })),
    validator(
      'query',
      z.object({
        start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        end: z.coerce
          .bigint()
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          })
          .exactOptional(),
        metric: z.enum(['concurrent_sandboxes', 'sandbox_start_rate']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
