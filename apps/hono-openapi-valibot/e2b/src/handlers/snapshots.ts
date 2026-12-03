import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SnapshotInfoSchema, _401Response, _429Response, _500Response } from '../components'

export const snapshotsHandler = new Hono().get(
  '/snapshots',
  describeRoute({
    summary: 'List snapshots',
    description: 'List all snapshots for the team',
    tags: ['snapshots'],
    security: [
      { ApiKeyAuth: [] },
      { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
      { AdminApiKeyAuth: [], AdminTeamAuth: [] },
      { AdminJWTAuth: [], AdminTeamAuth: [] },
    ],
    responses: {
      '200': {
        description: 'Successfully returned snapshots',
        headers: { 'X-Next-Token': { $ref: '#/components/headers/XNextToken' } },
        content: { 'application/json': { schema: resolver(v.array(SnapshotInfoSchema)) } },
      },
      '401': _401Response,
      '429': _429Response,
      '500': _500Response,
    },
  }),
  validator(
    'query',
    v.object({
      sandboxID: v.optional(
        v.pipe(v.string(), v.description('Filter snapshots by source sandbox ID')),
      ),
      name: v.optional(v.string()),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      nextToken: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
