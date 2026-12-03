import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PlayerSchema } from '../components'

export const rosterHandler = new Hono().get(
  '/roster',
  describeRoute({
    description: 'Roster data',
    operationId: 'getRoster',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(PlayerSchema)) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Team rosters',
    tags: ['teams'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        team: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2009 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2009),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
