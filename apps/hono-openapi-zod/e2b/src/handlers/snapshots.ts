import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(z.array(SnapshotInfoSchema)) } },
      },
      '401': _401Response,
      '429': _429Response,
      '500': _500Response,
    },
  }),
  validator(
    'query',
    z.object({
      sandboxID: z
        .string()
        .meta({ description: 'Filter snapshots by source sandbox ID' })
        .exactOptional(),
      name: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
