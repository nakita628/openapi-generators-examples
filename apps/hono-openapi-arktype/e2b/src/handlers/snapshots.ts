import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(type(SnapshotInfoSchema).array()) } },
      },
      '401': _401Response,
      '429': _429Response,
      '500': _500Response,
    },
  }),
  validator(
    'query',
    type({
      'sandboxID?': type('string').describe('Filter snapshots by source sandbox ID'),
      'name?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'nextToken?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
